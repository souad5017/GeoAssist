
import mongoose from "mongoose";

const siteSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true
    },

    adresse: {
        type: String,
        required: true,
        trim: true
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    secteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true
    },

    localisation: {
        type: {
            type: String,
            enum: ["Point"],
            required: true,
            default: "Point"
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
});



export default mongoose.model("Site", siteSchema);
