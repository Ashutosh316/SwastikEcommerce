import {User} from "../../models/userModel.js"

export const updateUserRole = async (req,res)=>{
    const userId = req.params.id;
    const {role} = req.body;

    try {
        const user = await User.findById(userId);
        console.log(req.params)

        if (!user) {
            console.log(`User with ID ${userId} not found.`);
            return res.status(404).json({
                success: false,
                message: 'User not found',
           
            });
        }
      

        //update user role

        user.role = role

        //save updated user

        await user.save();

        return res.status(200).json({
            success:true,
            message:"User role updated successfully",
            user,
        })



        
    } catch (error) {
        console.log(error);
        
    }
}