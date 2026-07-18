import mongoose from "mongoose";

async function connectDB(){
    try{
    const connect=await mongoose.connect(process.env.MONGODB_URL)
    console.log("Connnected TO DB")
    }
    catch(err){
        console.log(err);
    }
}

export default connectDB;
