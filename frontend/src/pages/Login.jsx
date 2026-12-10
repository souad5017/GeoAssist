import { useState } from "react";
import { useLoginMutate } from "../services/auth";
import { toast } from 'sonner'
import { useNavigate } from "react-router-dom";
import AuthComponent from "../components/authComponent";

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    const { mutate } = useLoginMutate()
    function handleSubmit(e) {
        e.preventDefault()
        mutate({ email, password }, {
            onSuccess: ({ result }) => {
                // console.log(data);

                toast.success("Your login success")

                // console.log(data);


                if (result.user.role === "client") {
                    navigate("/client")
                } else if (result.user.role === "technicien") {
                    navigate("/technicien")
                }
            },
            onError: () => {
                toast.error("Login Failed!")
            }
        })
    }

    return (
        <AuthComponent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-label text-label-sm text-light-on-surface">Email:</label>
                    <input
                        id="email"
                        className="w-full px-3 py-2.5 rounded bg-light-surface border border-light-border text-body-md text-light-on-surface placeholder:text-light-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="password" className="font-label text-label-sm text-light-on-surface" >Password:</label>
                    <input
                        id="password"
                        className="w-full px-3 py-2.5 rounded bg-light-surface border border-light-border text-body-md text-light-on-surface placeholder:text-light-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"

                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-red-hover transition-colors duration-state-change shadow-sm">
                    <span data-design-text-token="label-lg" className="font-label text-label-lg">Sign In to GeoAssist</span>
                </button>
            </form>
        </AuthComponent>
    )
} 