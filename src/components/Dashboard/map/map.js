import { useContext, useState } from 'react';
import { useEffect } from 'react';
import L from 'leaflet'
import { MapContainer, useMap,TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import marker from './marker.svg'
import { selectContext } from '../../../context';
import { getLocation } from '../../../RealtimeDB';



 function MyMap() {
  const [location,setLocation] = useState(null);
  const {SelectedVehicle} = useContext(selectContext);

  useEffect(() => {
  if (!SelectedVehicle) return;

  // Subscribe
  const unsubscribe = getLocation(SelectedVehicle.id, setLocation);

  // Unsubscribe when vehicle changes or component unmounts
  return () => {
    if (unsubscribe) unsubscribe(); //  just call the returned function
  };
}, [SelectedVehicle]);






  // console.log(SelectedVehicle.id);

  //   setLocation(getLocation(SelectedVehicle.id))
  if(!location){
    return(
      <div>Loading Map.....</div>
    )
  }
  // console.log(location);

  
  
  const logoIcon = L.icon({
    iconUrl: marker,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -20]
  });

  return (
    <MapContainer
      center={location}
      zoom={15}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />

      <RecenterAutomatically location={location} />

      <Marker icon={logoIcon} position={location}>
        <Popup>
          this is your vehicle's location
        </Popup>
      </Marker>
    </MapContainer>
  );
}




const RecenterAutomatically = ({ location }) => {
  const map = useMap();

  useEffect(() => {
    if (location) { // ✅ check for valid location
      map.setView(location);
    }
  }, [location, map]);

  return null;
};



export default MyMap;