import { User } from "../../models/userModel.js";
import bcrypt from "bcryptjs"
import cloudinary from "../../utils/cloudinary.js";
import getDataUri from "../../utils/datauri.js";



export const register = async(req,res)=>{
    try {

      
        
       
        const {fullname , email , password , role}= req.body;

          console.log(fullname , email , password , role);

        if(!fullname || !email  || !password || !role){
            return res.status(400).json({
                message:"Something is missing",
                success:false
            })

        };
        // // Handle file upload if file is provided
        const file = req.file;
        if (!file) {
            return res.status(400).json({
                message: "File is required",
                success: false,
            });
        }
        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

        console.log(req.file)

        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({
                message:"User already exist with this eamil",
                success:false,
            })
        }

        
        const hashedPssword = await bcrypt.hash(password , 10);

        await User.create({
            fullname,
            email,
            password:hashedPssword,
            profilePic:cloudResponse.secure_url,
            role
        })

        return res.status(200).json({
            message:"Account Created Successfully.",
            success:true
        })

        
    } catch (error) {
        console.log(error);
        
    }
}