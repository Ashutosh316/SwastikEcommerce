import { User } from "../models/userModel.js";


export const getAllUsers = async(req,res)=>{
    try {
        //find all the users exclude the password fields

        const users = await User.find().select('-password');
        if(!users){
            return res.status(400).json({
                message:"no user found",
                success:false
            })
        }

        //if users are found then return the data
        return res.status(200).json({
           success:true,
           users,
            
        })
        
    } catch (error) {
        console.error(error);
        
    }
}