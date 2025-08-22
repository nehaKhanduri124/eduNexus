import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
        console.log("🔍 Connecting to MongoDB Atlas...");
        
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }

        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log(`✅ MongoDB Connected to database: ${conn.connection.name}`);
        return conn;
    } catch (error) {
        console.error("❌ MongoDB Connection Failed!");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);

        if (error.name === "MongoServerError" || error.name === "MongooseServerSelectionError") {
            console.error("💡 Tip: Make sure your MongoDB Atlas cluster is running and the connection details are correct.");
            console.error("💡 Tip: Check if your IP is whitelisted in MongoDB Atlas Network Access.");
        }

        process.exit(1);
    }
};

export default connectDB;
