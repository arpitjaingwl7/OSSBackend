import mongoose from "mongoose";



const userSchema=new mongoose.Schema({
    name:{
        type:String,
        
        
    },
    age:{
        type:Number,
        required:[true,"Age is required"]
    }
})

const User= mongoose.model("User",userSchema)


export default User