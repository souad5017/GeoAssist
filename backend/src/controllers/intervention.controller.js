import { createIntervention, getInterventions } from "../services/intervention.service.js"


export async function getInterventionsController(req, res, next) {
    try {
        const { id, role } = req.user
        const filter = res.query

        const interventions = await getInterventions(id, role, filter)

        res.status(200).json({ interventions })

    } catch (err) {
        next(err)
    }
}


export async function createInterventionController(req, res, next) {
    try {
        const { id } = req.user
        const data = req.body

        const intervention = await createIntervention(id, data)

        res.status(201).json({
            intervention
        })
    }
    catch (err) {
        next(err)
    }
}