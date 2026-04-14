const express = require('express');
const router=express.Router();
const authmiddleware=require('../middlewares/auth-middleware');

router.get('/welcome',authmiddleware,(req,res)=>{
    const {username,userId,email,role}=req.user;
    res.json({
        message:`Welcome ${username}!`,
        user:{
           _id: userId,
           email:email,
           username: username,
           role: role
        }
    })
});
module.exports=router;