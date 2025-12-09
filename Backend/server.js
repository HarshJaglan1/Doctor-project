import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'

// app config

const app=express()
const port=process.env.port ||4000
app.use(cors())
connectDB()
connectCloudinary()
// middlewares

app.use(express.json())
app.use(cors())
app.use('/uploads', express.static('uploads'));
app.use(express.urlencoded({ extended: true }));


// endpoints

app.use('/api/admin', adminRouter);
// localhost:4000/api/admin


// app.get('/',(req,res)=>{
//     res.send("Hello World")
// })

app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body;
    console.log("Email from frontend:", email);
    console.log("Password from frontend:", password);
    // Remaining logic...
});

// Server

app.listen(port,()=>{
    console.log("server started");
})