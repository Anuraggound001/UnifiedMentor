/**
 * Demo Data for Hospital Operation Scheduler
 * This file contains sample data for testing the application
 * 
 * Usage:
 * 1. Open the browser console
 * 2. Copy and paste the loadDemoData() function
 * 3. Run loadDemoData() to populate your Firestore database
 */

// Sample demo data
const demoData = {
    // Sample theaters
    theaters: [
        {
            id: 'theater-1',
            name: 'Operating Theater 1',
            capacity: 15,
            equipment: ['Anesthesia Machine', 'Surgical Lights', 'Patient Monitor', 'Defibrillator'],
            status: 'available',
            location: 'Main Building, Floor 2',
            isActive: true
        },
        {
            id: 'theater-2',
            name: 'Operating Theater 2',
            capacity: 12,
            equipment: ['Anesthesia Machine', 'Surgical Lights', 'C-Arm', 'Electrocautery'],
            status: 'in-use',
            location: 'Main Building, Floor 2',
            isActive: true
        },
        {
            id: 'theater-3',
            name: 'Emergency Theater',
            capacity: 20,
            equipment: ['Anesthesia Machine', 'Surgical Lights', 'Patient Monitor', 'Defibrillator', 'Blood Warmer'],
            status: 'available',
            location: 'Emergency Wing, Floor 1',
            isActive: true
        },
        {
            id: 'theater-4',
            name: 'Cardiac Surgery Theater',
            capacity: 25,
            equipment: ['Heart-Lung Machine', 'IABP', 'Surgical Lights', 'TEE Machine', 'Defibrillator'],
            status: 'maintenance',
            location: 'Cardiac Wing, Floor 3',
            isActive: true
        }
    ],

    // Sample operations
    operations: [
        {
            id: 'op-1',
            patientName: 'John Smith',
            patientMRN: '12345678',
            procedureName: 'Appendectomy',
            scheduledDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
            estimatedDuration: 90, // minutes
            priority: 'urgent',
            status: 'scheduled',
            theaterId: 'theater-1',
            theaterName: 'Operating Theater 1',
            surgeonId: 'user-doctor-1',
            surgeonName: 'Dr. Sarah Johnson',
            anesthesiologistId: 'user-anesthesiologist-1',
            anesthesiologistName: 'Dr. Mike Chen',
            nurseIds: ['user-nurse-1', 'user-nurse-2'],
            notes: 'Patient allergic to penicillin. Use alternative antibiotics.',
            createdBy: 'user-admin-1',
            createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
            updatedAt: new Date()
        },
        {
            id: 'op-2',
            patientName: 'Emily Davis',
            patientMRN: '87654321',
            procedureName: 'Cholecystectomy',
            scheduledDate: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
            estimatedDuration: 120,
            priority: 'elective',
            status: 'scheduled',
            theaterId: 'theater-2',
            theaterName: 'Operating Theater 2',
            surgeonId: 'user-doctor-2',
            surgeonName: 'Dr. Robert Wilson',
            anesthesiologistId: 'user-anesthesiologist-1',
            anesthesiologistName: 'Dr. Mike Chen',
            nurseIds: ['user-nurse-1', 'user-nurse-3'],
            notes: 'Laparoscopic approach preferred. Patient has diabetes.',
            createdBy: 'user-admin-1',
            createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
            updatedAt: new Date()
        },
        {
            id: 'op-3',
            patientName: 'Michael Brown',
            patientMRN: '11223344',
            procedureName: 'Emergency Trauma Surgery',
            scheduledDate: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
            estimatedDuration: 180,
            priority: 'emergency',
            status: 'scheduled',
            theaterId: 'theater-3',
            theaterName: 'Emergency Theater',
            surgeonId: 'user-doctor-1',
            surgeonName: 'Dr. Sarah Johnson',
            anesthesiologistId: 'user-anesthesiologist-2',
            anesthesiologistName: 'Dr. Lisa Wang',
            nurseIds: ['user-nurse-2', 'user-nurse-4'],
            notes: 'MVA patient. Multiple injuries. Blood type O+.',
            createdBy: 'user-admin-1',
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            updatedAt: new Date()
        },
        {
            id: 'op-4',
            patientName: 'Jennifer Wilson',
            patientMRN: '55667788',
            procedureName: 'Knee Replacement',
            scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
            estimatedDuration: 150,
            priority: 'elective',
            status: 'scheduled',
            theaterId: 'theater-1',
            theaterName: 'Operating Theater 1',
            surgeonId: 'user-doctor-3',
            surgeonName: 'Dr. James Anderson',
            anesthesiologistId: 'user-anesthesiologist-1',
            anesthesiologistName: 'Dr. Mike Chen',
            nurseIds: ['user-nurse-3', 'user-nurse-4'],
            notes: 'Total knee replacement. Patient has osteoarthritis.',
            createdBy: 'user-doctor-3',
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            updatedAt: new Date()
        },
        {
            id: 'op-5',
            patientName: 'David Thompson',
            patientMRN: '99887766',
            procedureName: 'Cardiac Bypass Surgery',
            scheduledDate: new Date(Date.now() + 48 * 60 * 60 * 1000), // Day after tomorrow
            estimatedDuration: 300,
            priority: 'urgent',
            status: 'scheduled',
            theaterId: 'theater-4',
            theaterName: 'Cardiac Surgery Theater',
            surgeonId: 'user-doctor-4',
            surgeonName: 'Dr. Maria Rodriguez',
            anesthesiologistId: 'user-anesthesiologist-2',
            anesthesiologistName: 'Dr. Lisa Wang',
            nurseIds: ['user-nurse-1', 'user-nurse-2', 'user-nurse-5'],
            notes: 'Triple bypass required. High-risk patient.',
            createdBy: 'user-admin-1',
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
            updatedAt: new Date()
        }
    ],

    // Sample patients
    patients: [
        {
            id: 'patient-1',
            mrn: '12345678',
            firstName: 'John',
            lastName: 'Smith',
            dateOfBirth: '1985-03-15',
            gender: 'male',
            bloodType: 'A+',
            allergies: ['Penicillin'],
            emergencyContact: {
                name: 'Jane Smith',
                relationship: 'Spouse',
                phone: '(555) 123-4567'
            },
            insurance: 'Blue Cross Blue Shield',
            notes: 'History of hypertension'
        },
        {
            id: 'patient-2',
            mrn: '87654321',
            firstName: 'Emily',
            lastName: 'Davis',
            dateOfBirth: '1978-11-22',
            gender: 'female',
            bloodType: 'B+',
            allergies: ['Latex'],
            emergencyContact: {
                name: 'Tom Davis',
                relationship: 'Husband',
                phone: '(555) 987-6543'
            },
            insurance: 'Aetna',
            notes: 'Diabetic - Type 2'
        },
        {
            id: 'patient-3',
            mrn: '11223344',
            firstName: 'Michael',
            lastName: 'Brown',
            dateOfBirth: '1992-07-08',
            gender: 'male',
            bloodType: 'O+',
            allergies: [],
            emergencyContact: {
                name: 'Susan Brown',
                relationship: 'Mother',
                phone: '(555) 456-7890'
            },
            insurance: 'Medicaid',
            notes: 'MVA patient - trauma case'
        }
    ],

    // Sample resources
    resources: [
        {
            id: 'resource-1',
            name: 'Anesthesia Machine Model A',
            type: 'equipment',
            category: 'anesthesia',
            status: 'available',
            location: 'Equipment Storage A',
            lastMaintenance: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            nextMaintenance: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
        },
        {
            id: 'resource-2',
            name: 'Surgical Light Set',
            type: 'equipment',
            category: 'lighting',
            status: 'in-use',
            location: 'Operating Theater 1',
            lastMaintenance: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
            nextMaintenance: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000)
        },
        {
            id: 'resource-3',
            name: 'Propofol 200mg',
            type: 'medication',
            category: 'anesthesia',
            status: 'available',
            quantity: 25,
            unit: 'vials',
            expiryDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
            location: 'Pharmacy'
        }
    ]
};

/**
 * Load demo data into Firestore
 * Run this function in the browser console after authentication
 */
async function loadDemoData() {
    if (!window.auth || !window.auth.currentUser) {
        console.error('❌ Please log in first before loading demo data');
        return;
    }

    if (!window.firestoreUtils) {
        console.error('❌ Firestore utilities not available');
        return;
    }

    console.log('🔄 Loading demo data...');

    try {
        // Load theaters
        console.log('📍 Loading theaters...');
        for (const theater of demoData.theaters) {
            await window.firestoreUtils.addDocument('theaters', {
                ...theater,
                createdAt: new Date(),
                updatedAt: new Date()
            });
        }
        console.log('✅ Theaters loaded successfully');

        // Load operations
        console.log('🏥 Loading operations...');
        for (const operation of demoData.operations) {
            await window.firestoreUtils.addDocument('operations', {
                ...operation,
                createdAt: operation.createdAt,
                updatedAt: operation.updatedAt
            });
        }
        console.log('✅ Operations loaded successfully');

        // Load patients
        console.log('👥 Loading patients...');
        for (const patient of demoData.patients) {
            await window.firestoreUtils.addDocument('patients', {
                ...patient,
                createdAt: new Date(),
                updatedAt: new Date()
            });
        }
        console.log('✅ Patients loaded successfully');

        // Load resources
        console.log('🔧 Loading resources...');
        for (const resource of demoData.resources) {
            await window.firestoreUtils.addDocument('resources', {
                ...resource,
                createdAt: new Date(),
                updatedAt: new Date()
            });
        }
        console.log('✅ Resources loaded successfully');

        console.log('🎉 All demo data loaded successfully!');
        
        // Show success notification
        if (window.showSuccess) {
            window.showSuccess('Demo data loaded successfully! Refresh the page to see the updates.', {
                title: 'Demo Data Loaded',
                duration: 5000
            });
        }

        // Log the activity
        if (window.logActivity) {
            await window.logActivity('demo_data_loaded', {
                theaters: demoData.theaters.length,
                operations: demoData.operations.length,
                patients: demoData.patients.length,
                resources: demoData.resources.length
            });
        }

    } catch (error) {
        console.error('❌ Error loading demo data:', error);
        
        if (window.showError) {
            window.showError('Error loading demo data: ' + error.message, {
                title: 'Demo Data Error'
            });
        }
    }
}

/**
 * Clear all demo data from Firestore
 * Use with caution - this will delete data!
 */
async function clearDemoData() {
    if (!window.auth || !window.auth.currentUser) {
        console.error('❌ Please log in first before clearing data');
        return;
    }

    if (!confirm('⚠️ Are you sure you want to clear all demo data? This action cannot be undone!')) {
        return;
    }

    console.log('🗑️ Clearing demo data...');

    try {
        const collections = ['theaters', 'operations', 'patients', 'resources'];
        
        for (const collectionName of collections) {
            console.log(`🗑️ Clearing ${collectionName}...`);
            const documents = await window.firestoreUtils.getDocuments(collectionName);
            
            for (const doc of documents) {
                await window.firestoreUtils.deleteDocument(collectionName, doc.id);
            }
            
            console.log(`✅ ${collectionName} cleared`);
        }

        console.log('🎉 All demo data cleared successfully!');
        
        if (window.showSuccess) {
            window.showSuccess('Demo data cleared successfully!', {
                title: 'Data Cleared'
            });
        }

    } catch (error) {
        console.error('❌ Error clearing demo data:', error);
        
        if (window.showError) {
            window.showError('Error clearing demo data: ' + error.message, {
                title: 'Clear Data Error'
            });
        }
    }
}

// Export functions to global scope for console usage
window.loadDemoData = loadDemoData;
window.clearDemoData = clearDemoData;
window.demoData = demoData;

console.log(`
📋 Demo Data Helper Functions Available:

🔄 loadDemoData() - Load sample data into your database
🗑️ clearDemoData() - Clear all demo data (use with caution)
📊 demoData - View the raw demo data object

💡 Usage:
1. Log in to your application first
2. Open browser console (F12)
3. Run: loadDemoData()
4. Refresh the page to see the data

⚠️ Make sure you have proper Firestore security rules set up!
`);
