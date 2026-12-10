import api from "../api"


export const loginRequest = async (body)=>{
    const res = await api.post("/auth/login" , body)

    return res.data
}