import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User.js";

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingUser = await User.findOne({
            email: "technicien@gmail.com",
        });

        if (existingUser) {
            console.log("User already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("password", 10);

        await User.create({
            nom: "Test Client",
            email: "technicien@geoassist.com",
            password: hashedPassword,
            role: "technicien",
            disponible: true,
            localisation: {
                type: "Point",
                coordinates: [-2.9273164, 35.1778755]
            },
            positionMajLe: new Date()
        });

        console.log("Test user created successfully");
    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedUser();