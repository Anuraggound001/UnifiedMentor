window.helpers = (function(){
	function qs(selector, scope){ return (scope||document).querySelector(selector); }
	function qsa(selector, scope){ return Array.from((scope||document).querySelectorAll(selector)); }
	function on(el, event, handler){ el && el.addEventListener(event, handler); }
	function toggle(el, show){ if(!el) return; el.classList[show ? 'remove' : 'add']('hidden'); }
	function setText(id, text){ var el = document.getElementById(id); if(el) el.textContent = text; }
	function formatDate(date){ try { return new Date(date).toLocaleString(); } catch(_) { return ''; } }
	return { qs, qsa, on, toggle, setText, formatDate };
})();

window.togglePassword = function(inputId){
	var input = document.getElementById(inputId);
	if(!input) return;
	input.type = input.type === 'password' ? 'text' : 'password';
};
