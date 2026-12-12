import express from 'express'
import { authenticate } from '../middlewares/auth.js'
import { createInterventionController, getInterventionsController } from '../controllers/intervention.controller.js'


const router = express.Router()

router.get('/' , authenticate ,getInterventionsController )
router.post('/' , authenticate ,createInterventionController )


export default router 