import { api } from "./http";

export async function getLocations(){

    const locations = await api("/location")

    return locations
}

export async function getLocationById(id){

    const location = await api("/location/"+ id)

    return location
}

export async function createLocation(data){
    const location = await api("/location", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    return location
}