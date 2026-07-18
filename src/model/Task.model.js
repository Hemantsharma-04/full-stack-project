import mongoose from "mongoose";

const taskSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true

    },
    description:{
        type:String,
        required:true

    },
    dueDate:{
        type:Date
        
    },
    priority:{
        type:String,
        enum:["low","medium","high" ],
        default:"medium"

    },
    category:{
        type:String,
        default:"General",
        trim:true

    },
    status:{
        type:String,
        enum:["To-Do","In Progress","Done"],
        default:"To-Do"

    },
    completed:{
        type:Boolean,
        default:false

    },
    user :{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    }
})
const userModel=mongoose.model("task",taskSchema);
export default userModel