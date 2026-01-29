import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.ts";
import authRoutes from "./routes/auth.routes.ts";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Server is running");
});


const PORT = process.env.PORT || 6000;

const server = http.createServer(app);

app.use("/api/auth", authRoutes);


connectDB().then(() => {
    server.listen(PORT, () => {
        console.log("Server is running on port ", PORT);
    });
}).catch((error) => {
    console.log("MongoDB connection error: ", error);
    process.exit(1);
});