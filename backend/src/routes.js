import express from "express"
import authRoutes from "./routes/auth.routes.js"
import secteurRoutes from "./routes/secteur.routes.js"
import siteRoutes from "./routes/site.routes.js"
import interventionsRoutes from "./routes/intervention.routes.js"

const router = express.Router()

router.use("/auth" , authRoutes)
router.use("/secteurs", secteurRoutes);
router.use("/sites", siteRoutes);
router.use("/interventions", interventionsRoutes);

export default router