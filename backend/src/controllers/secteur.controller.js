import { getSecteurs } from "../services/secteur.service.js"


export async function getSecteursController(req, res, next) {
  try  {
        const { actif } = req.query

        let isActif

        if (actif === "true") isActif = true
        if (actif === "false") isActif = false

        const secteurs = await getSecteurs(isActif)

        res.status(200).json({
            secteurs
        })
    }
    catch(err){
        next(err)
    }
}