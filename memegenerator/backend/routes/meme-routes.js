// routes/meme-routes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const authmiddleware = require("../middlewares/auth-middleware");
const adminmiddleware = require("../middlewares/admin-middleware");
const {
  createMeme,
  editMeme,
  deleteMeme,
  getAllMemes,
  getMemeById
} = require("../controllers/meme-controller");
const upload = multer({ dest: "uploads/" });
// Create meme
router.post("/create", authmiddleware, upload.array("media",5), createMeme);

// Edit meme
router.put("/edit/:memeId", authmiddleware, upload.array("media",5), editMeme);

// Delete meme (user can delete own, admin can delete all)
router.delete("/delete/:memeId", authmiddleware, deleteMeme);

// Get all memes
router.get("/getallmeme", authmiddleware, getAllMemes);

// Get meme by id
router.get("/getallmeme/:memeId", authmiddleware, getMemeById);

module.exports = router;
