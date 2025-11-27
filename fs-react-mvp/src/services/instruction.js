import { api } from "./http"

export async function createInstruction(data){
    const instruction = await api("/instruction", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    return instruction
}