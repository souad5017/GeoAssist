import express from "express"
import router from "./routes.js"


const app = express()

app.use(express.json())

app.use("/api", router)
app.get('/' , (req, res)=>{
    res.json({
        message:"GeoAssist welcome page"
    })
})

export default app