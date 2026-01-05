import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    profilePic:{
        type:String,
        default:""
    },
    role:{
        type:String,
        enum:['general','admin'],
        required:true
    },
    //forgot password fields

    resetToken: String,
    
    resetTokenExpiry: Date,




},{timestamps:true});
export const User = mongoose.model("User", userSchema);