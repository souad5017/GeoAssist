import { createSite, getSites } from "../services/site.service.js"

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

export async function createSiteController(req , res , next) {
    try{
        const userId = req.user.id
        const data = req.body

        const site  = await createSite(userId , data)

        res.status(201).json({
            site 
        })
    }catch(err){
        next(err)
    }
}