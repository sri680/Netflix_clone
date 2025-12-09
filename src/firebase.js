import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, 
    getAuth, 
    signInWithEmailAndPassword, 
    signOut} from 'firebase/auth';
import { addDoc, collection, getFirestore } from 'firebase/firestore'
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyCC6vcoUHDae-s0qCmxGYY4dwnueeH4Rus",
  authDomain: "netflix-clone-27831.firebaseapp.com",
  projectId: "netflix-clone-27831",
  storageBucket: "netflix-clone-27831.firebasestorage.app",
  messagingSenderId: "1089935136580",
  appId: "1:1089935136580:web:7c5f7d361411ba0b4fe911"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
    try {
       const res = await createUserWithEmailAndPassword(auth, email, password);
       const user = res.user;
       await addDoc(collection(db, 'user'),{
        uid: user.uid,
        name,
        authProvider: "local",
        email,
       });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))
        
    }
}

const login = async (email,password)=>{
    try {
        await signInWithEmailAndPassword(auth,email,password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}

const logout = ()=>{
    signOut(auth);
}

export {auth,db,login,signup,logout};