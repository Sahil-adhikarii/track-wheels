import './App.css';

import MainApp from './components/MainApp';
import { useState,useEffect } from 'react';
import SmallScreen from './components/SmallScreen.js';

function App() {

   const [isSmallScreen, setIsSmallScreen] = useState(
    window.innerWidth <= 750
  );

    useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 750);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  if(isSmallScreen){
    return(
      <div>
        <SmallScreen/>
      </div>
      
    )
  }

  return(
    <MainApp/>
  )
}

export default App;
