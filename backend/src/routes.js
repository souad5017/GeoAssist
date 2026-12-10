import express from "express"
import authRoutes from "./routes/auth.routes.js"
import secteurRoutes from "./routes/secteur.routes.js"


const router = express.Router()

router.use("/auth" , authRoutes)
router.use("/secteurs", secteurRoutes);

export default router