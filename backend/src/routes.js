import express from "express"
import authRoutes from "./routes/auth.routes.js"
import secteurRoutes from "./routes/secteur.routes.js"
import siteRoutes from "./routes/site.routes.js"


const router = express.Router()

router.use("/auth" , authRoutes)
router.use("/secteurs", secteurRoutes);
router.use("/sites", siteRoutes);

export default router