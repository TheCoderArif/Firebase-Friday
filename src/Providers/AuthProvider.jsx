import { createContext, useEffect, useState } from "react";
import { auth } from "../Firebase/Firebase";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

export const AuthContext = createContext(null);




const AuthProvider = ({children}) => {

    const [user, setUser] = useState()
    
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }
    
    const signInUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signOutUser = () => {
        return signOut(auth)
        .then(() =>  {
            console.log('sign out succesfull')
        })
        .catch((error) => {
            console.log('error', error);
        })
    }
    
    // onAuthStateChanged(auth, currentUser => {
    //     // console.log(currentUser);
    //     if (currentUser) {
    //         setUser(currentUser);
    //     }
    //     else{
    //         console.log('Error');
    //     }
    // })
    
    useEffect(() => {
        const unSubscribe =  onAuthStateChanged(auth, currentUser => {
            console.log(currentUser);
            if (currentUser){
                setUser(currentUser);

            }
            else{
                setUser(null)
            }
        } )

        return () => {
            unSubscribe();
        }
    },[]);
    
    
    const authData = {
        createUser,
        signInUser,
        user,
        signOutUser,
    }
    return (
        <AuthContext.Provider value={authData}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;