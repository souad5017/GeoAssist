import mongoose from "mongoose";

const user = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    }, password: {
        type: String,
        required: true,
        select: false,
    },
    role: {
        type: String,
        enum: ["client", "technicien"],
        required: true,
    },
    disponible: {
        type: Boolean,
        default: false,
    },

    localisation: {
        type: {
            type: String,
            enum: ["Point"],
        },
        coordinates: {
            type: [Number],
        },
    },

    positionMajLe: {
        type: Date,
    },

}, {
    timestamps: true,
}
)

export default mongoose.model("Uesr", user)