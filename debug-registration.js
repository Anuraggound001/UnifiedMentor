/**
 * Registration Debug Helper
 * Run this in browser console to debug registration issues
 */

// Debug function to check Firebase setup
function debugFirebaseSetup() {
    console.log('🔍 Debugging Firebase Setup...\n');
    
    // Check if Firebase is loaded
    if (typeof firebase === 'undefined') {
        console.error('❌ Firebase not loaded! Check CDN links.');
        return false;
    }
    console.log('✅ Firebase SDK loaded');
    
    // Check if auth is available
    if (!window.auth) {
        console.error('❌ Firebase Auth not initialized!');
        return false;
    }
    console.log('✅ Firebase Auth initialized');
    
    // Check if firestore is available
    if (!window.db) {
        console.error('❌ Firestore not initialized!');
        return false;
    }
    console.log('✅ Firestore initialized');
    
    // Check config
    console.log('📋 Firebase Config:', {
        projectId: firebase.app().options.projectId,
        authDomain: firebase.app().options.authDomain,
        apiKey: firebase.app().options.apiKey ? '✅ Present' : '❌ Missing'
    });
    
    return true;
}

// Test registration function
async function testRegistration() {
    console.log('🧪 Testing Registration Process...\n');
    
    if (!debugFirebaseSetup()) {
        return;
    }
    
    // Test form validation
    const testData = {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        role: 'admin',
        department: 'IT',
        password: 'test123',
        confirmPassword: 'test123'
    };
    
    console.log('📝 Test Data:', testData);
    
    // Validate form using the same function as registration
    if (window.authManager && window.authManager.validateRegistrationForm) {
        const validation = window.authManager.validateRegistrationForm(testData);
        console.log('🔍 Form Validation:', validation);
        
        if (!validation.isValid) {
            console.error('❌ Form Validation Failed:', validation.errors);
            return;
        }
        console.log('✅ Form validation passed');
    }
    
    console.log('✅ Registration setup looks good!');
    console.log('\n💡 If you still get errors, check:');
    console.log('1. Firebase Console Authentication is enabled');
    console.log('2. Firestore security rules are set');
    console.log('3. Network connection');
}

// Check specific registration error
function checkRegistrationError(error) {
    console.log('🚨 Registration Error Analysis:\n');
    
    const errorSolutions = {
        'auth/email-already-in-use': {
            problem: 'Email already registered',
            solution: 'Try with different email or use login instead'
        },
        'auth/weak-password': {
            problem: 'Password too weak',
            solution: 'Use at least 6 characters with mix of letters and numbers'
        },
        'auth/invalid-email': {
            problem: 'Invalid email format',
            solution: 'Check email format (example@domain.com)'
        },
        'auth/operation-not-allowed': {
            problem: 'Email/Password authentication not enabled in Firebase',
            solution: 'Go to Firebase Console > Authentication > Sign-in methods > Enable Email/Password'
        },
        'auth/network-request-failed': {
            problem: 'Network connection issue',
            solution: 'Check internet connection and try again'
        },
        'permission-denied': {
            problem: 'Firestore security rules blocking write',
            solution: 'Update Firestore rules to allow authenticated users'
        }
    };
    
    const errorCode = error.code;
    const solution = errorSolutions[errorCode];
    
    if (solution) {
        console.log('🔍 Error Code:', errorCode);
        console.log('❌ Problem:', solution.problem);
        console.log('✅ Solution:', solution.solution);
    } else {
        console.log('❓ Unknown error:', error.message);
        console.log('📝 Full error:', error);
    }
}

// Auto-run basic checks
console.log('🏥 Hospital Scheduler - Registration Debug Tool');
console.log('================================================\n');

// Run initial check
setTimeout(() => {
    debugFirebaseSetup();
    console.log('\n💡 To test registration: testRegistration()');
    console.log('💡 To analyze error: checkRegistrationError(errorObject)');
}, 1000);

// Export functions to global scope
window.debugFirebaseSetup = debugFirebaseSetup;
window.testRegistration = testRegistration;
window.checkRegistrationError = checkRegistrationError;

