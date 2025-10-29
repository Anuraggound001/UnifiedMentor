// Firebase config stub - replace with your real config in production
window.firebaseConfig = window.firebaseConfig || {
	apiKey: "",
	authDomain: "",
	projectId: "",
	storageBucket: "",
	messagingSenderId: "",
	appId: ""
};

(function initFirebase(){
	if (typeof firebase === 'undefined') {
		console.warn('Firebase SDK not loaded. The app will run in demo mode.');
		return;
	}
	try {
		firebase.initializeApp(window.firebaseConfig);
		window.auth = firebase.auth();
		window.db = firebase.firestore();
		window.storage = firebase.storage();
		console.log('Firebase initialized');
	} catch (e) {
		console.warn('Firebase init error or already initialized:', e && e.message ? e.message : e);
		try {
			window.auth = window.auth || firebase.auth();
			window.db = window.db || firebase.firestore();
			window.storage = window.storage || firebase.storage();
		} catch(_) {}
	}
})();
