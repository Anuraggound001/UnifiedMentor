(function(){
	var { qs, on, setText } = window.helpers || {};
	function initDashboard(){
		var sidebarToggle = qs('#sidebar-toggle');
		var sidebar = document.querySelector('.sidebar');
		if(sidebarToggle){ on(sidebarToggle, 'click', function(){ sidebar.classList.toggle('open'); }); }
		on(qs('#quick-schedule-btn'), 'click', function(){ window.showSuccess('Open schedule dialog (stub)'); });
		on(qs('#emergency-btn'), 'click', function(){ window.showError('Emergency workflow (stub)'); });
		setText('today-operations', '3');
		setText('active-theaters', '2');
		setText('available-surgeons', '5');
		setText('emergency-cases', '1');
	}
	window.dashboard = { init: initDashboard };
})();
