import { createIntervention, getInterventionById, getInterventions, getNearbyInterventions, takeIntervention, updateInterventionStatus } from "../services/intervention.service.js"


export async function getInterventionsController(req, res, next) {
  try {
    const { id, role } = req.user
    const filter = req.query

    // console.log(filter);
    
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


export async function getNearbyInterventionsController(req, res, next) {
  try {
    const technicienId = req.user.id;
    const { rayon } = req.query;

    const interventions = await getNearbyInterventions(
      technicienId,
      Number(rayon)
    );

    res.status(200).json({ interventions });
  } catch (err) {
    next(err);
  }
}


export const getInterventionByIdController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id: userId, role } = req.user;

    const intervention = await getInterventionById(
      id,
      userId,
      role
    );

    res.status(200).json({
      intervention
    });

  } catch (error) {
    next(error);
  }
};

export const takeInterventionController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const technicienId = req.user.id;
    const { rayon } = req.body;

    const intervention = await takeIntervention(
      id,
      technicienId , 
      rayon 
    );

    res.status(200).json({
      intervention
    });

  } catch (error) {
    next(error);
  }
};

export const updateInterventionStatusController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const technicienId = req.user.id;
    const { statut } = req.body;

    const intervention = await updateInterventionStatus(id, technicienId, statut
    );

    res.status(200).json({
      intervention
    });

  } catch (error) {
    next(error);
  }
};