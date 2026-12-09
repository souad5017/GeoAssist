import express from "express"
import authRoutes from "./routes/auth.routes.js"
import { authenticate } from "./middlewares/auth.js"
import { authorize } from "./middlewares/role.js"


const router = express.Router()

router.use("/auth" , authRoutes)
router.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

export default router