import Secteur from "../models/Secteur.js"

export const getSecteurs = async (actif)=>{

    const filter = {}

    if(typeof actif === "boolean"){
        filter.actif = actif
    }

    const secteurs = await Secteur.find(filter).sort({code : 1})

    return secteurs
}