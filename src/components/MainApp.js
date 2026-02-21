// import logo from './logo.svg';
// import 'bootstrap/dist/css/bootstrap.css';

// import {getDatabase} from "firebase/database"
// import {app} from "./Firebase"

import {  getAuth ,onAuthStateChanged } from 'firebase/auth';
import SignUP from './SignUp/SignUp';
import { Dashboard } from './Dashboard/Dashboard';
import { useEffect,useState } from 'react';

const auth = getAuth();

function MainApp() {
  const [user,setUser] = useState(null);

  useEffect(()=>{
    onAuthStateChanged(auth,(user)=>{
      if(user){
        setUser(user);
      }else{
        setUser(null);
      }
    })
  },[]);

  if(user == null){
    return(
      <div className="App">
      <SignUP></SignUP>
      </div>
    )
  }

  return (
    <div className="App">
      <Dashboard user={user}></Dashboard>      
      </div>
    
  );
}

export default MainApp;
