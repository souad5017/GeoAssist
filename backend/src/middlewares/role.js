import { ForbiddenError } from "../utils/errors.js";


export const authorize = (...role) => {
    return (req, res, next) => {
        if (!role.includes(req.user.role)) {
            return next(new ForbiddenError("Access forbidden"))
        }
        next();
    }
}