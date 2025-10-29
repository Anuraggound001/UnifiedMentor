(function(){
	var container = document.getElementById('toast-container');
	function ensure(){
		if(!container){
			container = document.createElement('div');
			container.id = 'toast-container';
			document.body.appendChild(container);
		}
	}
	function createToast(kind, message, options){
		ensure();
		var t = document.createElement('div');
		t.className = 'toast ' + (kind||'');
		var icon = document.createElement('div'); icon.innerHTML = kind==='error'?'⚠️':'✅';
		var content = document.createElement('div');
		var title = document.createElement('div'); title.className='title'; title.textContent = (options&&options.title) || (kind==='error'?'Error':'Success');
		var desc = document.createElement('div'); desc.className='desc'; desc.textContent = message;
		content.appendChild(title); content.appendChild(desc);
		var close = document.createElement('button'); close.className='close'; close.innerHTML='✖'; close.onclick=function(){ container.removeChild(t); };
		t.appendChild(icon); t.appendChild(content); t.appendChild(close);
		container.appendChild(t);
		var dur = (options && options.duration) || 3000;
		setTimeout(function(){ if(t.parentNode===container){ container.removeChild(t); } }, dur);
	}
	window.showSuccess = function(message, options){ createToast('success', message, options); };
	window.showError = function(message, options){ createToast('error', message, options); };
})();

