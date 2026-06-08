import userModel from "../model/userModel.js";

//Register 

export const register=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        const userExit=await userModel.findOne({email})
        if(userExit){
            return res.status(400).json({message:"User already exists"})
        }
        const user=await userModel.create({
            name,
            email,
            password
        })
        res.status(201).json(user);
    }catch(error){
        res.status(500).json({message:"Error in Registering user",error:error.message})
    }
}