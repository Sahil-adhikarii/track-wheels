import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";
import {app} from "./Firebase";
import { useState } from "react";

const auth = getAuth(app);

 export function LogIn(){

     const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    return(
      <div>
        <fieldset>
          <h2>LogIn / SignIn</h2>
          <label htmlFor = "email" >Email: </label>
            <input type="email" id="email" onChange={(val)=>{setEmail(val.target.value)}} /><br/>

            <label htmlFor="password" type="password">Password: </label>
            <input type="password" id="password" onChange={(val)=>{setPassword(val.target.value)}}/><br/>
            <button onClick={()=>{SignIn(email,password);}}>SignIn</button>
        </fieldset>
      </div>
    )


}

export function SignUpWithEmailAndPassword(){
 const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    return(
        <div>
          <fieldset>

             <h2>Register / SignUp</h2>
            <label htmlFor="email" >Email: </label>
            <input type="email" id="email" onChange={(val)=>{setEmail(val.target.value)}} /><br/>

            <label htmlFor="password">Password: </label>
            <input type="Password" id="password" onChange={(val)=>{setPassword(val.target.value)}}/><br/>
            <button onClick={()=>{SignUp(email,password);}}>SignUp</button>
          </fieldset>
           
            
        </div>
    )
}


//sign up = register new user 
//sign in  = login the user


const SignUp = (Email,Password)=>
    {
        createUserWithEmailAndPassword(auth, Email, Password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert("SignUp successfull");
    // console.log(user);
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // console.log(`${errorCode}: ${errorMessage}`);
    alert(errorMessage);
    // ..
  });
    }


const SignIn = (email,password)=>{
     signInWithEmailAndPassword(auth,email,password)
     .then((result)=>{alert("LogIn Successful")})
     .catch((err)=>{alert(err.message)});
}