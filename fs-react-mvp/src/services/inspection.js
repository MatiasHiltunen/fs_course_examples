import { api } from "./http";


export async function getInspectionTypes(){

    const types = await api("/inspection_type")

    return types
}

export async function createInspection(data){
    const location = await api("/inspection", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    return location
}

export async function getInspectionById(id) {
    const inspection = await api("/inspection/" + id)

    return inspection
}

export async function closeInspectionById(id) {
    const inspection = await api("/inspection/" + id,{
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
    })

    return inspection
}