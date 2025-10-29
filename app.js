(function(){
	document.addEventListener('DOMContentLoaded', function(){
		if(window.authManager && window.authManager.initUI){ window.authManager.initUI(); }
		if(window.dashboard && window.dashboard.init){ window.dashboard.init(); }
	});
})();
