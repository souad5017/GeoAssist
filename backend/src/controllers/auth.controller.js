import { loginService } from "../services/auth.service.js";


export const login = async (req, res, next) => {
    try{
        const { email, password } = req.body

        const result = await loginService(email, password)


        res.status(200).json({
            result
        })
    }
    catch(err){
        next(err)
    }
}