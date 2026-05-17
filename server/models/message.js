import mongoose from "mongoose";

const msgSchema = new mongoose.Schema({
   senderId :{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    require:true
   },
   reciverId :{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    require:true
   },
   text:{
    type:String,
   },
   image:String,
   seen:{
    type:Boolean,
    default:false
   },

} , {timestamps:true});

const Msg = mongoose.model("chatMsg",msgSchema);
export default Msg;