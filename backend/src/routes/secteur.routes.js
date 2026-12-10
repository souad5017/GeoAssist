
import express from "express";
import { getSecteursController } from "../controllers/secteur.controller.js";
import { authenticate } from "../middlewares/auth.js";
import { authorize } from "../middlewares/role.js";


const router = express.Router();

router.get("/",authenticate , authorize("client"), getSecteursController);

export default router;
