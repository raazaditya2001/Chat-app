import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/user.js";
import bcrypt from 'bcryptjs';


//signUp User
export const signUp = async(req,res)=>{
    const { fullName , email , password , bio} = req.body;

    try{
        if(!fullName || !email || !password || !bio){
            return res.json({success: false , message : "Missing Details"});
        }

        const user = await User.findOne({email});
        if(user){
            return res.json({success: false , message : "Account Already Exist"});

        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password , salt);

        const newUser = await User.create({
            fullName , email , password: hashedPassword , bio
        });

        const token = generateToken(newUser._id);

        res.json({ success : true , userData : newUser, token , message : "Account Created Successfully"});
    }catch(error){
        console.log(error.message);
        res.json({success : false , message : error.message});
    }
}

// login User

export const login = async ( req ,res) =>{
    try{
        const {email ,password} = req.body;
        const userData = await User.findOne({email});

        const isPasswordCorrect = await bcrypt.compare(password, userData.password);

        if(!isPasswordCorrect){
            return res.json({success: false , message: "Invalid credentials"});
        }

        const token = generateToken(userData._id);

        res.json({success: true , userData , token , message : "Login successful"});
    }catch(error){
        console.log(error);
        res.json({success : false , message: error.message});
    }
}

//check user is authenticated
export const checkAuth = (req,res)=>{
    res.json({success : true ,user : req.user});
};


// update user profile
export const updateProfile = async (req,res)=>{
    try{
        const {profilePic, bio ,fullName } = req.body;
        const userId = req.user._id;
        let updatedUser;

        console.log(profilePic);
        console.log(typeof profilePic);

        if(!profilePic){
            updatedUser = await User.findByIdAndUpdate(userId,{bio , fullName},{new:true});
        }else{
            const upload = await cloudinary.uploader.upload(profilePic,{
                resource_type:"image"
                });
            console.log(upload);
            updatedUser = await User.findByIdAndUpdate(userId ,{profilePic:upload.secure_url , bio , fullName}, { new:true});
            
        }
        res.json({success:true , user:updatedUser});
    }catch(error){
        res.json({success:false, message:error.message});
    }
}