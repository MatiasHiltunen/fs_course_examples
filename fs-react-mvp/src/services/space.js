import { api } from "./http"

export async function getSpaces(queryParams = ""){
    const spaces = await api("/space" + queryParams)

    return spaces
}

export async function getSpaceById(id){
    const space = await api("/space/" + id)

    return space
}

export async function createSpace(data){
    const space = await api("/space", {
        headers: {
            "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify(data)
    })

    return space
}