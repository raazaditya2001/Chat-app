import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        require:true, 
        unique : true,
    },
    fullName : {
        type:String,
        require:true, 
    },
    password : {
        type:String,
        require:true,
        minlength: 6 
    },
    profilePic : {
        type:String,
        default:"", 
    },
    bio : {
        type:String,
        default:"Hey I am using QuickChat", 
    },
} , {timestamps:true});

const User = mongoose.model("chatUser",userSchema);
export default User;