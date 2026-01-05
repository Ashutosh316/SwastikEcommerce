import { User } from "../../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const login = async(req,res)=>{
    try {
        const {email , password , role}=req.body;
        if(!email || !password || !role ){
            return res.status(400).json({
                message:"Something is missing",
                success:false
            })
        }

        let user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"Iccorrect email or password",
                success:false
            })
        }
        
        const isPasswordMatch = await bcrypt.compare(password , user.password)
        if(!isPasswordMatch){
            return res.status(400).json({
                message:"Incorrect email or password.",
                success: false,
            })
        };

        if(role!==user.role){
            return res.status(400).json({

                message:"Account does not exist with current role",
                success:false
            })
        }

        const tokenData={
            userId: user._id
        }

        const token = await jwt.sign(tokenData , process.env.SECRET_KEY,{expiresIn:'1d'})

        user = {
            id: user._id,
            fullname: user.fullname,
            email:user.email,
            profilePic:user.profilePic,
            role:user.role,

        }

        return res.status(200).cookie("token", token,{maxAge: 1 * 24 * 60 * 60 * 1000, httpsOnly:true, sameSite:'strict'}).json({
            message:`welcome back ${user.fullname}`,
            user,
            success:true
        })
        
        
    } catch (error) {
       console.log(error);
        
    }
}
