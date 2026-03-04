const mongoose = require("mongoose");

const wallpaperSchema = new mongoose.Schema({
  title: String,
  category: String,
  imageUrl: String
});

module.exports = mongoose.model("Wallpaper", wallpaperSchema);