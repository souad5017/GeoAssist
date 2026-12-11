import express from "express";
import { getSitesController , createSiteController, updateSiteController } from "../controllers/site.controller.js";
import { authenticate } from "../middlewares/auth.js";
import { authorize } from "../middlewares/role.js";

const router = express.Router();

router.get( "/", authenticate, authorize("client"), getSitesController);
router.post( "/", authenticate, authorize("client"), createSiteController);
router.post( "/:id", authenticate, authorize("client"), updateSiteController);

export default router;
