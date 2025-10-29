(function(){
	var { qs, qsa, on, toggle } = window.helpers || {};
	var authManager = {
		validateRegistrationForm: function(data){
			var errors = {};
			if(!data.firstName) errors.firstName = 'First name required';
			if(!data.lastName) errors.lastName = 'Last name required';
			if(!data.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) errors.email = 'Valid email required';
			if(!data.role) errors.role = 'Role required';
			if(!data.department) errors.department = 'Department required';
			if(!data.password || data.password.length < 6) errors.password = 'Min 6 chars password';
			if(data.password !== data.confirmPassword) errors.confirmPassword = 'Passwords do not match';
			return { isValid: Object.keys(errors).length === 0, errors: errors };
		},
		initUI: function(){
			var loginForm = qs('#login-form');
			var registerForm = qs('#register-form');
			var authContainer = qs('#auth-container');
			var loading = qs('#loading-screen');
			toggle(loading, false);
			toggle(authContainer, true);
			on(qs('#show-register'), 'click', function(e){ e.preventDefault(); registerForm.classList.remove('hidden'); loginForm.classList.add('hidden'); });
			on(qs('#show-login'), 'click', function(e){ e.preventDefault(); loginForm.classList.remove('hidden'); registerForm.classList.add('hidden'); });
			if(loginForm){ on(loginForm, 'submit', function(e){ e.preventDefault(); authManager.login(); }); }
			if(registerForm){ on(registerForm, 'submit', function(e){ e.preventDefault(); authManager.register(); }); }
		},
		login: function(){
			var email = qs('#login-email').value.trim();
			var password = qs('#login-password').value;
			if(window.auth){
				window.auth.signInWithEmailAndPassword(email, password).then(function(){ window.showSuccess('Logged in'); authManager.onAuth(); }).catch(function(err){ window.showError(err.message); });
			} else {
				window.showSuccess('Demo login successful'); authManager.onAuth({ email: email, displayName: email.split('@')[0] });
			}
		},
		register: function(){
			var data = {
				firstName: qs('#register-firstname').value.trim(),
				lastName: qs('#register-lastname').value.trim(),
				email: qs('#register-email').value.trim(),
				role: qs('#register-role').value,
				department: qs('#register-department').value.trim(),
				password: qs('#register-password').value,
				confirmPassword: qs('#register-confirm-password').value
			};
			var result = authManager.validateRegistrationForm(data);
			if(!result.isValid){ window.showError('Please fix form errors'); return; }
			if(window.auth){
				window.auth.createUserWithEmailAndPassword(data.email, data.password).then(function(){ window.showSuccess('Account created'); authManager.onAuth(); }).catch(function(err){ window.showError(err.message); });
			} else {
				window.showSuccess('Demo account created'); authManager.onAuth({ email: data.email, displayName: data.firstName + ' ' + data.lastName });
			}
		},
		onAuth: function(user){
			var dashboard = qs('#dashboard-container');
			var authContainer = qs('#auth-container');
			toggle(authContainer, false);
			toggle(dashboard, true);
			var name = (user && (user.displayName || user.email)) || 'User';
			document.getElementById('user-name').textContent = name;
			document.getElementById('user-role').textContent = 'Loading role...';
		}
	};
	window.authManager = authManager;
})();
