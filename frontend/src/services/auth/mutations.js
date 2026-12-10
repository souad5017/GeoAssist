import { useMutation } from "@tanstack/react-query"
import { loginRequest } from "./api"
import { useAuth } from "../../context/AuthContext"

export const useLoginMutate = () => {

    const { setUser, setToken } = useAuth()
    return useMutation({
        mutationFn: loginRequest,
        onSuccess: ({ result }) => {
            setUser(result.user)
            setToken(result.token)

            localStorage.setItem("user" , JSON.stringify(result.user))
            localStorage.setItem("token" , result.token)
        }
    })
}