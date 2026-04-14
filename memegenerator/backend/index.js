const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./database/db');
const authRoutes = require('./routes/auth-routes');
const homeRoutes = require('./routes/home-route');
const adminRoutes = require('./routes/admin-routes');
const memeRoutes = require('./routes/meme-routes');
const commentRoutes = require('./routes/comment-routes');
connectDB();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);     // login, register, logout
app.use("/api/home", homeRoutes);     // welcome or test route
app.use("/api/memes", memeRoutes);    // meme CRUD
app.use("/api/action", commentRoutes); // comments + reactions
app.use("/api/admin", adminRoutes);  

app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running on port 3000');
});