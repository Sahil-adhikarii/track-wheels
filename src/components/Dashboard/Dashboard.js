import "./Dashboard.css";
import { useEffect } from "react";
import { getAuth,signOut } from "firebase/auth";
import SearchIcon from "../../assets/searchIcon.svg"
import AddIcon from "../../assets/addIcon.svg"
import logo from "../../assets/logo.svg"
import bus from "../../assets/bus.svg"
import VehicleData from "./data.json"
// import setting from "../../assets/setting.svg"
import SignOutImg from "../../assets/signOut.svg"

const auth = getAuth();

export const Dashboard = ({user}) => {

    useEffect(() => {
    alert(`Welcome ${user.displayName}`);
  }, []); // runs only once

  return (
    <div className="dashboard">
      <Vehicles></Vehicles>
      <Map></Map>
    </div>
  );
};

const Vehicles = () => {
  return (
    <div className="vehicles">
      <HeadForVehicles />
      <VehicleListView />
    </div>
  );
};

const Map = () => {
  return <div className="map">
    <div>
        <img className="logo" src={logo} alt="logo"/>
    <h1 className="locate_text">Locate Vehicle Here</h1>
    </div>
    
  </div>;
};

const HeadForVehicles = () => {
  return (
    <div className="headForVehicles">
        <div>
            <h2>Vehicles</h2>
            <div className="btn_area">
                <button className="AddIcon"><img src={AddIcon} alt="AddIcon" /></button>
                <button className="signout" onClick={()=>{SignOut(auth)}}><img className="signOut" src={SignOutImg} alt="Sign-Out"/></button>
                
            </div>
            
        </div>
      
      <div className="searchBar">
        <img className="SearchIcon" src={SearchIcon} alt="SearchIcon"/>
        <input className="searchArea" type="text" placeholder="Search Vehicle" />
      </div>
    </div>
  );
};

const VehicleListView = () => {
  const data = VehicleData.Vehicles;
  return (
    <div className="VehicleListView">
        {data.map(Vehicle =><VehicleCard key={Vehicle.id} vehicle={Vehicle}/>)}
    </div>
  );
};

const VehicleCard = ({vehicle}) =>{
    return(
        <div className="vehicleCard">
            <div>
                <img src={bus} alt="IMG" />
            </div>
            <div className="cardDetail">
                <h3>{vehicle.name}</h3>
                <p>{`Driver: ${vehicle.driver}`}</p>
            </div>

        </div>
    );
}


const SignOut = (auth) => {
  
signOut(auth).then(() => {
  // Sign-out successful.
}).catch((error) => {
  alert(error);
});
}