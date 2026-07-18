import mongoose from "mongoose"
import bcrypt from 'bcryptjs'

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Password Must contain 8 characters"],
        select : false

    }
    
})

userSchema.pre("save",async function (next){
    if(!this.isModified("password")){
        console.log("Not modified");
        return next();
    }

    const salt=await bcrypt.genSalt(10);
    this.password= await bcrypt.hash(this.password,salt)

    next()
    
})

userSchema.methods.matchPassword=async function (enteredPassword){
    const compare= await bcrypt.compare(enteredPassword,this.password)
    return compare;


}

const userModel=mongoose.model("users", userSchema);

export default userModel;