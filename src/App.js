// import logo from './logo.svg';
// import 'bootstrap/dist/css/bootstrap.css';

// import {getDatabase} from "firebase/database"
// import {app} from "./Firebase"
import {  getAuth ,onAuthStateChanged } from 'firebase/auth';
import './App.css';
import SignUP from './components/SignUp/SignUp';
import { Dashboard } from './components/Dashboard/Dashboard';
import { useEffect,useState } from 'react';

const auth = getAuth();

function App() {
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

export default App;
