import validator from 'validator'
import bycrypt from 'bcrypt'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import jwt from 'jsonwebtoken'
// api for adding docs
const addDoc=async(req,res)=>{
    try{

        const { name, email, pass, speciality, degree, experience, about, fee, address } = req.body;
        const imageFile = req.file;
    

    if (!name) return res.status(400).json({ success: false, message: "Name is missing" });
    if (!email) return res.status(400).json({ success: false, message: "Email is missing" });
    if (!pass) return res.status(400).json({ success: false, message: "Password is missing" });
    if (!speciality) return res.status(400).json({ success: false, message: "Speciality is missing" });
    if (!degree) return res.status(400).json({ success: false, message: "Degree is missing" });
    if (!experience) return res.status(400).json({ success: false, message: "Experience is missing" });
    if (!about) return res.status(400).json({ success: false, message: "About section is missing" });
    if (!fee) return res.status(400).json({ success: false, message: "Fee is missing" });
    if (!address) return res.status(400).json({ success: false, message: "Address is missing" });
    if (!imageFile) return res.status(400).json({ success: false, message: "Image file is missing" });
        
    if(!validator.isEmail(email)){
           return  res.json({sucess:false,message:"Enter a valid email"})
        }
    if(pass.length<8){
        return  res.json({sucess:false,message:"Enter a Strong Password"})
    }
    const salt=await bycrypt.genSalt(10)
    const hashedPass=await bycrypt.hash(pass,salt)
    // upload img to  cloundinary
    const imageUpload=await cloudinary.uploader.upload(imageFile.path,{resource_type:"image"})
    const imgUrl=imageUpload.secure_url


    const doctorData={
        name,
        email,
        image:imgUrl,
        pass:hashedPass,
        speciality,
        degree,
        experience,
        about,
        fee,
        address:JSON.parse(address),
        date:Date.now()
    }
const newDoctor=new doctorModel(doctorData)
await newDoctor.save();
res.json({sucess:true,message:"Doctor added" })
    }
    catch(error){
        console.error(error);
        res.json({success:false,message:error.message})
    }
}

// API for admin login


const loginAdmin=async(req,res)=>{
try{

    const {email,pass}=req.body;
    if(email===process.env.ADMIN_EMAIL && pass===process.env.ADMIN_PASSWORD){

        const token=jwt.sign(email+pass,process.env.JWT_SECRET)
        res.json({success:true,message:token})



    }else{
        res.json({success:false,message:"Invalid CREDs"})
    }

}catch(err){
    console.log(err);
    res.json({success:false,message:err.message})
}
}

// API To get All doctores list for admin panel

const allDoctors=async(req,res)=>{
    try {
        const doctors=await doctorModel.find({}).select('-pass')
        res.json({success:true,doctors})
    } catch (error) {
        console.log(error);
        res.json({success:true,message:error.message})

    }
}
export {addDoc,loginAdmin,allDoctors}