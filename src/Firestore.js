import { app } from "./Firebase";
import { getAuth,deleteUser } from "firebase/auth"
import { getFirestore, doc,setDoc, collection } from "firebase/firestore" ;


export const firestore = getFirestore(app);

export const addUser = async (user) => {
  const Doc = {
    name: user.displayName,
    email: user.email,
    photo: user.photoURL,
    createdAt: new Date()
  };

  try{
      await setDoc(doc(firestore, "Users", user.uid), Doc, {merge:true});
        console.log("User saved with UID:", user.uid);
  }catch(err){
    const auth = getAuth(app);
    const user = auth.currentUser;
    deleteUser(user)
    .then(()=>{console.log("User deleted due to incorrect signup");
    })

    console.error("Error saving user",err);
    throw(err);
  }
};



export const updateUser = async (user) => {
    const Doc = {
    name: user.displayName,
    email: user.email,
    photo: user.photoURL,
  };

  try{
      await setDoc(doc(firestore, "Users", user.uid), Doc, { merge: true });
        console.log("User Updated");
  }catch(err){
    console.log("Error Updating user",err);
  }
}
