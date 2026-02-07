// import logo from './logo.svg';
// import 'bootstrap/dist/css/bootstrap.css';

// import {getDatabase} from "firebase/database"
// import {app} from "./Firebase"
import './App.css';
import SignUP from './components/SignUp/SignUp';
import  {LogIn,SignUpWithEmailAndPassword}  from './login';



function App() {
  return (
    <div className="App">
      <SignUP></SignUP>
      
      </div>
  );
}

export default App;
