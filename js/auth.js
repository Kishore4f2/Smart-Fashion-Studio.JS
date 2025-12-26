// Firebase Authentication Logic
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBoNkcT1dUF6_IDF5KiFdveQfy-GiGn-kY",
    authDomain: "smart-fashion-studio.firebaseapp.com",
    projectId: "smart-fashion-studio",
    storageBucket: "smart-fashion-studio.firebasestorage.app",
    messagingSenderId: "192689778092",
    appId: "1:192689778092:web:b28cae76866b2a9a4cde09",
    measurementId: "G-H3TW719E5F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Sign Up Handler
window.handleSignup = async (e) => {
    e.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim().toLowerCase();
    const password = document.querySelector('#password').value;

    if (!name || !email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update Profile Name
        await updateProfile(user, { displayName: name });

        // Save to local storage for existing app compatibility
        const appUser = {
            name: name,
            email: email,
            uid: user.uid,
            id: user.uid // Backward compat
        };
        window.storage.set('user', appUser);

        alert('Account created successfully! Welcome to Smart Fashion Studio.');
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Signup Error:", error);
        let msg = "Error creating account.";
        if (error.code === 'auth/email-already-in-use') msg = "Email is already in use.";
        if (error.code === 'auth/weak-password') msg = "Password should be at least 6 characters.";
        alert(msg);
    }
};

// Login Handler
window.handleLogin = async (e) => {
    e.preventDefault();

    const email = document.querySelector('#email').value.trim().toLowerCase();
    const password = document.querySelector('#password').value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Sync with local storage
        const appUser = {
            name: user.displayName || email.split('@')[0],
            email: user.email,
            uid: user.uid,
            id: user.uid
        };
        window.storage.set('user', appUser);

        alert('Login successful!');
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Login Error:", error);
        alert('Invalid email or password.');
    }
};

// Logout Handler (can be called from UI)
window.handleLogout = async () => {
    try {
        await signOut(auth);
        window.storage.remove('user');
        window.location.reload();
    } catch (error) {
        console.error("Logout Error:", error);
    }
};

// Auth State Observer - Keeps Local Storage in Sync
onAuthStateChanged(auth, (user) => {
    if (user) {
        const appUser = {
            name: user.displayName || user.email.split('@')[0],
            email: user.email,
            uid: user.uid,
            id: user.uid
        };
        // Only set if not already set to avoid loops, or just ensure consistency
        const current = window.storage.get('user');
        if (!current || current.uid !== user.uid) {
            window.storage.set('user', appUser);
        }
    } else {
        // User is signed out
        if (window.storage.get('user')) {
            window.storage.remove('user');
            // If we are on a protected page, redirect? 
            // For now, let the page logic handle it on reload/init
        }
    }
});
