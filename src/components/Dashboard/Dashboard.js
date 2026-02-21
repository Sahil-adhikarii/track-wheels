import "./Dashboard.css";
import { useContext, useEffect, useState } from "react";
import { getAuth, signOut } from "firebase/auth";
import SearchIcon from "../../assets/searchIcon.svg";
import AddIcon from "../../assets/addIcon.svg";
import logo from "../../assets/logo.svg";
// import bus from "../../assets/bus.svg";
// import VehicleData from "./data.json";
import { searchContext, selectContext,dataContext,locationContext, addVehicleContext,messageContext } from "../../context";
import { searchAndAddVehicle, VehicleList } from "./addVehicle";
// import setting from "../../assets/setting.svg"
import SignOutImg from "../../assets/signOut.svg";
import MyMap from "./map/map";
// import vehicleImg from "../../assets/bus.svg";
import moreIcon from "../../assets/more.svg";
import closeIcon from "../../assets/close.svg";
// import { firestore } from "../../Firestore";
// import { getLocation } from "../../RealtimeDB";
// import { query } from "firebase/firestore";

const auth = getAuth();

export const Dashboard = ({ user }) => {
  const [AddVehicleState,setAddVehicleState] = useState(false);
  // console.log(user.uid);
  // console.log(user);
  const [location,setLocation] = useState(null);
    const [SelectedVehicle, setSelectedVehicle] = useState(null);
    const [Message,setMessage] = useState("");
    const [data, setData] = useState([]);
    

  // useEffect(() => {
  //   alert(`Welcome ${user.displayName}`);
  // }, [user.displayName]); // runs only once

  return (
    
    <div className="dashboard">
      <dataContext.Provider value={{data,setData}}>

      <addVehicleContext.Provider value={{AddVehicleState,setAddVehicleState}}>

      <selectContext.Provider value={{ SelectedVehicle, setSelectedVehicle }}>
      <messageContext.Provider value={{Message,setMessage}}>
    <locationContext.Provider value={{location,setLocation}}>

      <Vehicles></Vehicles>
      <Map></Map>
    </locationContext.Provider>
      </messageContext.Provider>
      </selectContext.Provider>
      </addVehicleContext.Provider>
      </dataContext.Provider>
    </div>
  );
};

const Vehicles = () => {
  const [searchQuery, setSearchQuery] = useState("");
  // const searchQuery = "b"

  return (
    <div className="vehicles">
      <searchContext.Provider value={{ searchQuery, setSearchQuery }}>
        
          <HeadForVehicles />
          <VehicleListView />

      </searchContext.Provider>
    </div>
  );
};

const Map = () => {
  const {SelectedVehicle} = useContext(selectContext);
  if (!SelectedVehicle){
    return (
      <div className="map">
        <div>
          <img className="logo" src={logo} alt="logo" />
          <h1 className="locate_text">Locate Vehicle Here</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="Map">
      <MapHeader />
      <MyMap />
    </div>
  );
};



// const handelAddVehicleCardVisibility = () =>{
//   const {AddVehicleState} = useContext(addVehicleContext);
// const addvehicleCard = document.getElementById("addVehicleCard");
// if(AddVehicleState) {
  
//   addvehicleCard.style.visibility = "visible";
// }else{
//     addvehicleCard.style.visibility = "hidden";
// }
// }



const HeadForVehicles = () => {

  const {setData}  = useContext(dataContext);
  const {AddVehicleState,setAddVehicleState} = useContext(addVehicleContext);


  const {Message,setMessage} = useContext(messageContext);
  const query = useContext(searchContext);
  
  const handelVehicleAdd = async () =>{
    const vehicleID = document.getElementById("VehicleID").value;
    const vehicleName = document.getElementById("VehicleName").value;
  if(vehicleID == "" || vehicleName == ""){
    
    setMessage("! Plese Enter all fields");
  }
  
  else{
    try{
      const res = await searchAndAddVehicle(vehicleID,vehicleName);
      if(res == ""){
        const newVehicle = await VehicleList(); // or just the one you added
        setData(newVehicle); // update state → re-render
        setAddVehicleState(false);
      }else{
        setMessage(res);
      }
    }catch(err){
      console.error(err);
    }
    
  }
  

}

  return (
    <div className="headForVehicles">
      <div>
        <h2>Vehicles</h2>
        <div className="btn_area">
          <button  onClick={()=>{setAddVehicleState(true);}} className="AddIcon">
            <img src={AddIcon} alt="AddIcon" />
          </button>
          <div style={{visibility:(AddVehicleState)?"visible":"hidden"}} className="addVehicle" id="addVehicleCard">
            <div className="header">
              <h2>Add Vehicle</h2>
                <button id="closeAddvehicleCard" onClick={()=>{setAddVehicleState(false)}}><img style={{width:"15px"}} src={closeIcon} alt="close"/></button>
            </div>
              <div className="inputs">
                
                <input id="VehicleName" type="text" placeholder="Set Name for the Vehicle"/>
                <input id="VehicleID" placeholder="Vehicle ID / Number (LU35R2)"/>
                <div>
                    <p id="message">{Message}</p>
                </div>
                
                <button onClick={()=>{handelVehicleAdd()}}>Add</button>
              </div>
          </div>
          <button
            className="signout"
            onClick={() => {
              SignOut(auth);
            }}
          >
            <img className="signOut" src={SignOutImg} alt="Sign-Out" />
          </button>
        </div>
      </div>

      <div className="searchBar">
        <img className="SearchIcon" src={SearchIcon} alt="SearchIcon" />
        <input
          className="searchArea"
          type="text"
          placeholder="Search Vehicle"
          onChange={(e) => {
            query.setSearchQuery(e.target.value);
          }}
        />
      </div>
    </div>
  );
};



const VehicleListView = () => {

  const query = useContext(searchContext);
  const {data,setData} = useContext(dataContext);

    useEffect(() => {
    const fetchVehicles = async () => {
      const vehicles = await VehicleList();
      setData(vehicles);
    };

    fetchVehicles();
  }, []);


  // VehicleList();
  if(!data.length){
    return(<></>);
  }
   const filteredVehicles = data.filter((vehicle) =>
    vehicle.name.toLowerCase().includes(query.searchQuery.toLowerCase()),
  );

 

  return (
    <div className="VehicleListView">
      {filteredVehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
};

const VehicleCard = ({ vehicle }) => {
  const {setSelectedVehicle,SelectedVehicle} = useContext(selectContext);
  const isSelected = (SelectedVehicle?.id === vehicle.id);
  return (
    <div
      onClick={() => {
        setSelectedVehicle(vehicle);
        
      }}
      className={`${(isSelected)?"ActiveVehicle":"vehicleCard"}`}
    >
      <div>
        <img className="vehicleImg" src={vehicle.imgUrl} alt="IMG" />
      </div>
      <div className="cardDetail">
        <h3>{vehicle.name}</h3>
        <p>{`Driver: ${vehicle.driver}`}</p>
      </div>
    </div>
  );
};

const SignOut = (auth) => {
  signOut(auth)
    .then(() => {
      // Sign-out successful.
    })
    .catch((error) => {
      alert(error);
    });
};

const MapHeader = () => {
  const {SelectedVehicle} = useContext(selectContext);
  
  return (
    <div className="mapHeader">
      <div className="basicInfo">
        <img className="headerImg" src={SelectedVehicle.imgUrl} alt="vehicle_img" />
        <div>
          <h3>{SelectedVehicle.name}</h3>
          <p>{SelectedVehicle.vehicleNumber}</p>
        </div>
      </div>
      <div className="otherDetails">
          <p>Phone: {SelectedVehicle.driverNumber}</p>
          <img className="moreIcon" src={moreIcon}  alt="moreIcon"/>
      </div>
    </div>
  );
};

