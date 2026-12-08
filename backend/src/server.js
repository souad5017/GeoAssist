import app from "./app.js";
import "dotenv/config";
import connectDB from "./config/db.js";


const startServer = async ()=>{
    try{
        await connectDB()

        app.listen(process.env.PORT || 5000, ()=>{
            console.log("GeoAssist server running")
        })
    }catch(err){
        console.error(err.message)
        process.exit(1)
    }
}

startServer()