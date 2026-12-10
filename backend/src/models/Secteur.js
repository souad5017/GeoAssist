
import mongoose from "mongoose";

const secteurSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },

    libelle: {
        type: String,
        required: true,
        trim: true
    },

    actif: {
        type: Boolean,
        default: true
    }
});

export default mongoose.model("Secteur", secteurSchema);


