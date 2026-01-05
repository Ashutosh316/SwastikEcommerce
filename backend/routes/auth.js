import express from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/userModel.js'
import { sendEmail } from '../utils/sendEmail.js'
import bcrypt from 'bcryptjs';


const router = express.Router();
const SECRET_KEY = process.env.SECRET_KEY

//forgot password

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    console.log(email);
    

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found', success: false });
    }

    const token = jwt.sign({ id: user._id }, SECRET_KEY, { expiresIn: '15m' });

    const resetLink = `http://localhost:5173/reset-password/${token}`;

    await sendEmail(
      user.email,
      'Reset your password',
      `Click the link to reset your password: ${resetLink}`
    );

    console.log("Reset link:", resetLink);

    return res.status(200).json({
      message: 'Reset link sent to your email',
      success: true
    });

  } catch (error) {
    console.error('Error in forgot-password:', error);
    return res.status(500).json({
      message: 'Something went wrong. Please try again later.',
      success: false
    });
  }
});


//reset password

router.post('/reset-password/:token',async(req,res)=>{
    const {token}= req.params;
    const {password} = req.body;
    try {
        const decoded =jwt.verify(token,SECRET_KEY);
        const hashed = await bcrypt.hash(password,10)
        await User.findByIdAndUpdate(decoded.id,{password:hashed});
        res.json({message:'Password reset succesfully'});
    } catch (err) {
        res.status(400).json({
            message:"Invalid or expired token"
        })
    }
})


export default router;