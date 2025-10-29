(function(){
	var memory = { theaters: {}, operations: {}, patients: {}, resources: {} };
	var useFirebase = !!(window.db && typeof window.db.collection === 'function');

	async function addDocument(collection, data){
		if(useFirebase){
			var ref = await window.db.collection(collection).add(data);
			return { id: ref.id };
		}
		var id = data.id || (collection + '-' + Math.random().toString(36).slice(2, 10));
		memory[collection] = memory[collection] || {};
		memory[collection][id] = { ...data, id: id };
		return { id: id };
	}
	async function getDocuments(collection){
		if(useFirebase){
			var snap = await window.db.collection(collection).get();
			return snap.docs.map(function(d){ return { id: d.id, ...d.data() }; });
		}
		return Object.values(memory[collection] || {});
	}
	async function deleteDocument(collection, id){
		if(useFirebase){
			await window.db.collection(collection).doc(id).delete();
			return;
		}
		if(memory[collection]) delete memory[collection][id];
	}

	window.firestoreUtils = { addDocument, getDocuments, deleteDocument };
})();
