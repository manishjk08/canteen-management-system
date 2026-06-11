import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    first_name:{
        type:String,
        required:true
    },
    last_name:{
        type:String,
    },
    email:{ 
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:["CANTEEN_ADMIN","EMPLOYEE"],
        default:"EMPLOYEE"
    }
    
})

const User= mongoose.model("User",userSchema);

export default User;
