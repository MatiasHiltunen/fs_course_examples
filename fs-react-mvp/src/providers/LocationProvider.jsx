import { useContext } from "react";
import {  createContext, useState } from "react";



const LocationContext = createContext()


export function LocationProvider({ children }) {
  const [locationData, setLocationData] = useState();

  return (
    <LocationContext.Provider value={[locationData, setLocationData]}>

        {children}

    </LocationContext.Provider>
  );
}



export const useLocationContext = () => useContext(LocationContext);

