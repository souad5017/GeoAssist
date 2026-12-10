import { getSites } from "../services/site.service.js"

export async function getSitesController(req, res, next) {
    try{
        const userId = req.user.id

        const sites = await getSites(userId)

        res.status(200).json({
            sites
        })
    }catch(err){
        next(err)
    }
}