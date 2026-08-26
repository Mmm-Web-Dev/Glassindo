import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    getStorage
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-storage.js";


// ========================================
// FIREBASE CONFIGURATION
// ========================================

const firebaseConfig = {

    apiKey: "AIzaSyBKSyAALxeR_IAGiZksNxVVy4qqkVMdqdo",

    authDomain: "glassindo.firebaseapp.com",

    projectId: "glassindo",

    storageBucket: "glassindo.firebasestorage.app",

    messagingSenderId: "472605130250",

    appId: "1:472605130250:web:b31ba20c84e17cb865a9f3"

};


// ========================================
// INITIALIZE FIREBASE
// ========================================

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

const storage = getStorage(app);


// ========================================
// EXPORT
// ========================================

export {
    app,
    auth,
    db,
    storage
};