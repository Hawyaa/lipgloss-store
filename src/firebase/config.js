import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your actual Firebase config
export const firebaseConfig = {
    apiKey: "AIzaSyBCn7_IpwJXzjOJnlvBX3a13RMT7T8v9eo",
    authDomain: "lipgloss-store.firebaseapp.com",
    projectId: "lipgloss-store",
    storageBucket: "lipgloss-store.firebasestorage.app",
    messagingSenderId: "376586532861",
    appId: "1:376586532861:web:afbc260ac23605741c0b94"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;