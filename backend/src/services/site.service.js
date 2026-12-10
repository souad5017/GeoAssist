import Site from "../models/Site.js"

export const getSites = async (clientId)=>{
    const sites = await Site.find({client: clientId}).sort({name : 1})

    return sites
}