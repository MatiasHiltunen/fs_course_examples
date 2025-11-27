const BASE_URL = "http://192.168.8.151:3000"

export async function api(endpoint, options) {
    
    const response = await fetch(BASE_URL + endpoint, options)
 
    const data = await response.json()

    return data
}


