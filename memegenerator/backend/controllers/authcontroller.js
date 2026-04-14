const express=require('express');
const user=require('../models/user');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
 
//register

const registeruser = async (req, res) => {
try{
    const {username, password, email,role}=req.body;
    const existinguser=await user.findOne({$or:[{username},{email}]});
    if(existinguser){
        return res.status(400).json({ 
            message:"User already exists either with this username or email..please try again with different credentials"
        });
    }

//hashing password

    const salt=await bcrypt.genSalt(10);
    const hashedpassword=await bcrypt.hash(password,salt);

//create a new user

    const newuser=new user({
        username,
        password:hashedpassword,
        email,
        role:role||'user'
    })
    await newuser.save();
    if(newuser){
        res.status(201).json({
        message:"User registered successfully"    
    })
}else{
        res.status(400).json({
            message:"User registration failed"
        })
    }
}catch(error){
  res.status(500).json({
    message:error.message
}  );

}

}


//login
const loginuser = async (req, res) => {
  try{
    const {username, password}=req.body;
    const existinguser=await user.findOne({username}); 
    if(!existinguser){
        return res.status(400).json({
            message:"Invalid credentials"
        });
    } 

//if the password is correct or not
    const ispasswordcorrect=await bcrypt.compare(password,existinguser.password);
    if(!ispasswordcorrect){
        return res.status(400).json({
            message:"Invalid credentials"
        });
    }
//create user token
    const token=jwt.sign({
        userId:existinguser._id,
        username:existinguser.username,
        email:existinguser.email,
        role:existinguser.role

        },process.env.JWT_SECRET_KEY,{
            expiresIn:'1d'
        });

        res.status(200).json({
            message:"User logged in successfully",
            token
        })

        }catch(error){
        res.status(500).json({
        message:error.message,
    
        });
  
  }
}
module.exports = {registeruser, loginuser};