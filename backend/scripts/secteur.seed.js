
import mongoose from "mongoose";
import "dotenv/config";
import Secteur from "../src/models/Secteur.js";


const secteurs = [
    {
        code: "CASA",
        libelle: "Casablanca",
        actif: true
    },
    {
        code: "RABAT",
        libelle: "Rabat",
        actif: true
    },
    {
        code: "TANGER",
        libelle: "Tanger",
        actif: false
    }
];

try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const secteur of secteurs) {
        await Secteur.updateOne(
            { code: secteur.code },
            { $setOnInsert: secteur },
            { upsert: true }
        );
    }

    console.log("Seed secteurs terminé !");
} catch (error) {
    console.error("Erreur Seed :", error);
} finally {
    await mongoose.disconnect();
}
