// server.js
import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from 'mongoose'
import connectCloudinary from "./src/config/coludinary.js";

import songRouter from "./src/routes/songeRout.js";
import albumRouter from "./src/routes/albumRoute.js";

// App config
const app = express();
const port = process.env.PORT || 4000;

// DB + Cloudinary
connectCloudinary();
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB connected successfully!'))
    .catch(err => console.error('MongoDB connection error:', err));

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/song", songRouter);
app.use("/api/album", albumRouter);

app.get("/", (req, res) => res.send("🎵 Spotify API Working"));

// Start server
app.listen(port, () => console.log(`🚀 Server started on port ${port}`));
