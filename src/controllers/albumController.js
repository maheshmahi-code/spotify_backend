import { v2 as cloudinary } from "cloudinary";
import albumModel from "../models/albumModel.js";   // ✅ added .js extension

// ➕ Add album
const addAlbum = async (req, res) => {
  try {
    const { name, desc, bgColour } = req.body;
    const imageFile = req.file;   // ✅ fixed (was res.file)

    if (!name || !desc || !bgColour || !imageFile) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: "image",
      folder: "albums"
    });

    const albumData = {
      name,
      desc,
      bgColour,
      image: imageUpload.secure_url
    };

    const album = new albumModel(albumData);  
    await album.save();

    res.json({ success: true, album });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📃 List albums
const listAlbum = async (req, res) => {
  try {
    const allAlbums = await albumModel.find().sort({ createdAt: -1 });
    res.json({ success: true, allAlbums });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ❌ Remove album
const removeAlbum = async (req, res) => {
  try {
     await albumModel.findByIdAndDelete(req.body.id)
    res.json({success:true,message:"Album removed"});
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export { addAlbum, listAlbum, removeAlbum };
