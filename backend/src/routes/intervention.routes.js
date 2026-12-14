import express from 'express'
import { authenticate } from '../middlewares/auth.js'
import { createInterventionController, getInterventionByIdController, getInterventionsController, getNearbyInterventionsController, updateInterventionStatusController } from '../controllers/intervention.controller.js'
import { authorize } from '../middlewares/role.js'
import {  takeInterventionController} from "../controllers/intervention.controller.js";

const router = express.Router()

router.get('/', authenticate, getInterventionsController)
router.post('/', authenticate, createInterventionController)
router.get("/proches", authenticate, authorize("technicien"), getNearbyInterventionsController);
router.get("/:id", authenticate, getInterventionByIdController);
router.patch( "/:id/prise-en-charge", authenticate, authorize("technicien"), takeInterventionController);
router.patch( "/:id/statut", authenticate, authorize("technicien"), updateInterventionStatusController
);
export default router 