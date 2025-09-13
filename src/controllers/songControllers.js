import { v2 as cloudinary } from "cloudinary";
import songModel from "../models/songModel.js"; // <-- added .js
import fs from "fs";


const addSong = async (req, res) => {
  try {
    const { name, desc, album } = req.body;
    const audioFile = req.files?.audio?.[0];
    const imageFile = req.files?.image?.[0];

    // Validate fields
    if (!name || !desc || !album || !audioFile || !imageFile) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Upload audio (stream for large files)
    const audioUpload = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "video" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );
      fs.createReadStream(audioFile.path).pipe(stream);
    });

    // Upload image
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: "image",
    });

    // Format duration
    const minutes = Math.floor(audioUpload.duration / 60);
    const seconds = Math.floor(audioUpload.duration % 60).toString().padStart(2, "0");
    const duration = `${minutes}:${seconds}`;

    // Save to DB
    const song = new songModel({
      name,
      desc,
      album,
      image: imageUpload.secure_url,
      file: audioUpload.secure_url,
      duration,
    });

    await song.save();

    res.status(201).json({
      success: true,
      message: "Song uploaded successfully",
      song,
    });
  } catch (error) {
    console.error("Error in addSong:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



// List Songs
const listSong = async (req, res) => {
  try {
    const allSongs = await songModel.find({});
    console.log("Fetched Songs:", allSongs);
    res.json({ success: true, songs: allSongs });
  } catch (error) {
    console.error("Error in listSong:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// removeSong Controller
const removeSonge = async (req, res) => {
  try {
    const { id } = req.body;   // ✅ get id from body
    if (!id) {
      return res.json({ success: false, message: "Song ID required" });
    }

    await songModel.findByIdAndDelete(id);
    res.json({ success: true, message: "Song removed" });
  } catch (error) {
    console.error("❌ removeSong Controller error:", error);
    res.json({ success: false, message: "Error in removeSong Controller" });
  }
};


export { addSong, listSong ,removeSonge};
