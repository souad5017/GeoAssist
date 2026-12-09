import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User.js";

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingUser = await User.findOne({
            email: "client@geoassist.com",
        });

        if (existingUser) {
            console.log("User already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("password", 10);

        await User.create({
            name: "Test Client",
            email: "client@geoassist.com",
            password: hashedPassword,
            role: "client",
        });

        console.log("Test user created successfully");
    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedUser();