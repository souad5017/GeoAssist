import express from "express"
import router from "./routes.js"
import cors from "cors"
import 'dotenv/config'
import { errorHandler } from "./middlewares/error.js"
const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json())

app.use("/api", router)
app.get('/' , (req, res)=>{
    res.json({
        message:"GeoAssist welcome page"
    })
})

app.use(errorHandler)
export default app