import { firestore } from "../../Firestore.js"
import { getAuth } from "firebase/auth"
import { getDoc, doc, setDoc, getDocs, collection } from "firebase/firestore"


const auth = getAuth();


export const searchAndAddVehicle = async (VehicleID, vehicleName) => {
    const user = auth.currentUser;

    try {
        const vehicleDocRef = doc(firestore, "Vehicles", VehicleID);
        const docSnap = await getDoc(vehicleDocRef);
        if (docSnap.exists()) {
            const vehicleID = docSnap.id;
            // const vehicle = docSnap.data();
            // console.log(docSnap.id);

            const Doc = {
                name: vehicleName,
                ref:vehicleDocRef
}
            await setDoc(doc(firestore, "Users", user.uid, "Vehicles", vehicleID), Doc, { merge: true });
            return ("");


        } else {
            return ("! No such vehicle found");
        }
    }
    catch (err) {
        console.error(err);
    }

}


export const validateID = () => {

}


export const VehicleList = async () => {
    const user = auth.currentUser;
    if (!user?.uid) return [];
    try {
        const Snapshot = await getDocs(collection(firestore, "Users", user.uid, "Vehicles"));
        const vehicles = await Promise.all(
            Snapshot.docs.map(async (doc) => {
                const data = doc.data();
                const VehicleRef = data.ref;


                // console.log("\nID:",doc.id,"\nName:",data.name,"\nRef",VehicleRef);
                if (VehicleRef){
                    const vehicleSnap = await getDoc(VehicleRef);
                    const vehicleData = vehicleSnap.data();
                    return {
                        id:doc.id,
                        name: data.name,
                        driver:vehicleData.driver,
                        driverNumber:vehicleData.driverNumber,
                        imgUrl:vehicleData.imgUrl,
                        type:vehicleData.type,
                        vehicleNumber:vehicleData.vehicleNumber                        
                    }
                }else{
                    return null;
                }
                
            })
        )
        return vehicles.filter(v => v !== null);
    }
    catch (err) {
        console.log(err);
        return [];
    }
}



