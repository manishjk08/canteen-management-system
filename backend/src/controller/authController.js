import userModel from "../model/userModel.js";
import RefreshTokenModel from "../model/refreshTokenModel.js";
import bcrypt from "bcrypt";
import {generateAccessToken,generateRefreshToken, verifyRefreshToken} from "../services/generateToken.js";
import { refreshCookieOptions } from '../services/cookieOptions.js'

//Register 
export const register=async(req,res,next)=>{
    try{
        const {first_name,last_name,email,password}=req.body;
        const userExist=await userModel.findOne({email})
        if(userExist){
            res.status(400)
            throw new Error("User already exist with this email")
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const user=await userModel.create({
            first_name,
            last_name,
            email,
            password:hashedPassword,
        })

        const userObj = user.toObject();
        delete userObj.password;

        res.status(201).json(
            {
                success:true,
                message:"User registered successfully",
                data:userObj
            }
        );
    }catch(error){
        next(error)
    }
}

//login

export const login=async(req,res,next)=>{
    try{
        const{email,password}=req.body;
        const user=await userModel.findOne({email})
        if(!user){
            res.status(400)
            throw new Error("Invalid credentials")
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            res.status(400)
            throw new Error("Invalid credentials")
        }
        const accessToken= generateAccessToken(user);
        const refreshToken=generateRefreshToken(user);

        const refreshExpiry= new Date();
        refreshExpiry.setDate(refreshExpiry.getDate()+7)
        await RefreshTokenModel.create({
            user:user._id,
            token:refreshToken,
            expires_at:refreshExpiry
        })
        res.cookie("refreshToken",refreshToken,refreshCookieOptions)

        res.status(200).json(
            {
                success:true,
                message:"User logged in successfully",
                data:{
                    id:user._id,
                    first_name:user.first_name,
                    last_name:user.last_name,
                    email:user.email,
                    role:user.role,
                    accessToken:accessToken,
                }
            }
        );
    }catch(error){
        next(error)
    }
}

//logout
export const logout=async(req,res,next)=>{
    try {
    const refreshToken=req.cookies.refreshToken
    if(refreshToken){
        await RefreshTokenModel.deleteOne({token:refreshToken})
    }
    res.clearCookie('refreshToken')
    res.status(200).json({
        success:true,
        message:"Logout successfully"
    })
    } catch (error) {
        next(error)
    }
}
//refresh token
export const refreshToken=async(req,res,next)=>{
    try {
       const refreshToken=req.cookies.refreshToken
       if(!refreshToken){
        res.status(401)
        throw new Error('No refresh token')
       }
       const stored=await RefreshTokenModel.findOne({token:refreshToken})
       if(!stored){
        res.status(401)
        throw new Error("Invalid or expired refresh token")
       }
       const decoded=verifyRefreshToken(refreshToken)
       const user=await userModel.findById(decoded._id)
       const newAccessToken=generateAccessToken(user)

       res.status(200).json(
        {
            success:true,
            message:"New Access token generated",
            data:{
                accessToken:newAccessToken
            }
        }
       )
    } catch (error) {
        next(error)
    }
}