
import {User} from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { generateTokenAndSetCookie } from '../utils/generateTokenAndSetCookie.js';
import { sendVerificationEmail,sendWelcomeEmail } from '../mailtrap/emails.js';
import { sendResetPasswordEmail,sendResetSuccessEmail } from '../mailtrap/emails.js';

export const signup = async (req, res) => {
    const{email, password, name} = req.body;

    try {
        if(!email || !password || !name){
            return res.status(400).json({message: 'Please fill in all fields'});
        }
        const userAlreadyExists = await User.findOne({email});
        if(userAlreadyExists){
            return res.status(400).json({success:false,message: 'User already exists'});
        }
const hashedPassword = await bcrypt.hash(password, 10);
const VerificationToken=Math.floor(100000 + Math.random() * 900000).toString();
const user =new User({
      email,
      password:hashedPassword,
      name,
      VerificationToken,
      VerificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000,
});
await user.save();

generateTokenAndSetCookie(res,user._id);
await sendVerificationEmail(user.email,VerificationToken);
res.status(201).json({success:true,message:'User created successfully',user:{...user._doc,password:undefined}});

    } catch (error) {
        res.status(400).json({success:false,message:error.message});
    }
};

export const verifyEmail = async (req, res) => {
    const { code } = req.body;
    try {
        const user = await User.findOne({ VerificationToken: code, VerificationTokenExpiresAt: { $gt: Date.now() } });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid or expired token' });
        }
        user.isVerified = true;
        user.VerificationToken = undefined;
        user.VerificationTokenExpiresAt = undefined;
        await user.save();
        await sendWelcomeEmail(user.email,user.name);
        res.status(200).json({ success: true, message: 'Email verified successfully' });
    } catch (error) {
        console.log("error in verify email",error);
        res.status(500).json({ success: false, message: error.message });
    }
}

export const login = async (req, res) => {
   const {email,password} = req.body;
    try {
        if(!email || !password){
            return res.status(400).json({success:false,message:'Please fill in all fields'});
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({success:false,message:'User not found'});
        }
        const isPasswordCorrect = await bcrypt.compare(password,user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({success:false,message:'Invalid credentials'});
        }
        generateTokenAndSetCookie(res,user._id);
        user.LastLogin = Date.now();
        await user.save();
        res.status(200).json({success:true,message:'Logged in successfully',user:{...user._doc,password:undefined}});
      
    } catch (error) {
        console.log("error in login",error);
        res.status(400).json({success:false,message:error.message});
    }
};
export const logout = (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ success: true, message: 'Logged out successfully' });
};

export const forgotPassword = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({
            email
        });
        if (!user) {
            return res.status(400).json({ success: false, message: 'User not found' });
        }
        const resetToken = crypto.randomBytes(20).toString('hex');
        const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000;
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpiresAt = resetTokenExpiresAt;
        await user.save();
        await sendResetPasswordEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`);
        res.status(200).json({ success: true, message: 'Reset password email sent successfully' });
    } catch (error) {
        console.log("error in forgot password",error);
        res.status(400).json({ success: false, message: error.message });
    }
}


export const resetPassword = async (req, res) => {
    try {
        const {token} = req.params;
        const { password } = req.body;
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpiresAt: { $gt: Date.now() }
        });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid or expired token' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpiresAt = undefined;
        await user.save();
        await sendResetSuccessEmail(user.email);
        res.status(200).json({ success: true, message: 'Password reset successfully' });
    } catch (error) {
        console.log("error in reset password",error);
        res.status(400).json({ success: false, message: error.message });

    }
}

export const checkAuth = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(400).json({ success: false, message: 'User not found' });
        }
        res.status(200).json({ success: true, user });
    } catch (error) {
        console.log("error in check auth",error);
        res.status(400).json({ success: false, message: error.message });
    }
}