import { api } from "./http";

export async function getTargetById(id){

    const target = await api("/target/"+id)

    return target
}

export async function getTargetsBySpaceId(id){
    const targets = await api("/target?spaceId=" + id)

    return targets
}

export async function createTarget(data){
    const target = await api("/target", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    return target
}