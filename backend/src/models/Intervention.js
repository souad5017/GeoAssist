
import mongoose from "mongoose";

const interventionSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    site: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Site",
        required: true
    },

    secteur: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Secteur",
        required: true
    },

    technicien: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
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
    },

    statut: {
        type: String,
        enum: [
            "a_prendre_en_charge",
            "affectee",
            "en_cours",
            "terminee"
        ],
        default: "a_prendre_en_charge"
    },

    dateCreation: {
        type: Date,
        default: Date.now
    },

    dateCloture: {
        type: Date,
        default: null
    },

    historique: {
        type: [{
            statut: {
                type: String,
                required: true
            },

            acteur: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },

            date: {
                type: Date,
                default: Date.now
            }
        }],
        default: []
    },

    notes: {
        type: [{
            texte: {
                type: String,
                required: true,
                minlength: 1,
                maxlength: 1000,
                trim: true
            },

            auteur: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },

            date: {
                type: Date,
                default: Date.now
            }
        }],
        default: []
    }
});

interventionSchema.index({ localisation: "2dsphere" });

export default mongoose.model("Intervention", interventionSchema);


