import User from "../models/User.js";
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'

export const loginService = async (email, password) => {
    const user = await User.findOne({ email }).select("+password")
    if (!user) {
        throw new UnauthorizedError("invalid email")
    }
    const passwordValid = await bcrypt.compare(password, user.password)
    if (!passwordValid) {
        throw new UnauthorizedError("Invalid email or password");
    }

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    )

    return {
        token,
        user
    }
}