import { getAuth, createUserWithEmailAndPassword, signInAnonymously } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA62k2Q6wwMyBthvK8Ee4stQj6L6xlM77Y",
  authDomain: "netflix-clone-aa675.firebaseapp.com",
  projectId: "netflix-clone-aa675",
  storageBucket: "netflix-clone-aa675.firebasestorage.app",
  messagingSenderId: "792271815141",
  appId: "1:792271815141:web:773e2edf8016c4efd56f0c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async ( name, email, password) => {
    try {
       const res = await createUserWithEmailAndPassword(auth, email, password);
       const user = res.user;
       await addDoc(collection(db, "users"), {
        uid: user.uid,
        name,
        authProvider: "local",
        email,
       });
    } catch (error) {
        console.log(error);
        alert(error.message);
    }
};



const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        alert(error.message);
    }
};

const logout = () => {
    signOut(auth);
};

// Create an anonymous session and store email in Firestore
const signupEmailOnly = async (email) => {
    try {
        const res = await signInAnonymously(auth);
        const user = res.user;
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name: null,
            authProvider: "anonymous",
            email,
        });
        return { ok: true };
    } catch (error) {
        console.log("signupEmailOnly error:", error);
        // Gracefully handle when anonymous sign-in is disabled
        if (error && error.code === 'auth/admin-restricted-operation') {
            return { ok: false, reason: 'anonymous-disabled' };
        }
        return { ok: false, reason: error?.code || 'unknown' };
    }
};

export { app, auth, db, signup, login, logout, signupEmailOnly };