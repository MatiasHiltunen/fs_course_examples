import { api } from "./http";


export async function createResult(data){
    const result = await api("/result", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    return result
}