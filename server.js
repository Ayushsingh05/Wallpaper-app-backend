require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const Wallpaper = require("./models/Wallpaper");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
});

const upload = multer({ dest: "uploads/" });

// Get all wallpapers
app.get("/api/wallpapers", async (req, res) => {
  const wallpapers = await Wallpaper.find();
  res.json(wallpapers);
});

// Upload wallpaper
app.post("/api/upload", upload.single("image"), async (req, res) => {
  const result = await cloudinary.uploader.upload(req.file.path);

  const wallpaper = new Wallpaper({
    title: req.body.title,
    category: req.body.category,
    imageUrl: result.secure_url
  });

  await wallpaper.save();
  res.json(wallpaper);
});

app.listen(5000, () => console.log("Server running on 5000"));