import { useState } from "react";
import { useLoginMutate } from "../services/auth";
import { toast } from 'sonner'
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    const { mutate } = useLoginMutate()
    function handleSubmit(e) {
        e.preventDefault()
        mutate({ email, password }, {
            onSuccess: () => {
                toast.success("Your login success")
                navigate("/dashboard")
            },
            onError: () => {
                toast.error("Login Failed!")
            }
        })
    }

    return (
        <div className="h-screen w-screen bg-blue-950 items-center justify-center flex " >
            <form onSubmit={handleSubmit} className=" w-full flex flex-col gap-5 items-center justify-center">
                <div className="flex flex-1 w-1/6 items-center justify-between">
                    <label htmlFor="email" className="text-white">Email:</label>
                    <input
                        id="email"
                        className="outline-1 text-white rounded-sm"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="flex flex-1 w-1/6 items-center justify-between">
                    <label htmlFor="password" className="text-white" >Password:</label>
                    <input
                        id="password"
                        className="outline-1 text-white rounded-sm"

                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button className="text-white" type="submit">
                    Login
                </button>
            </form>
        </div>
    )
} 