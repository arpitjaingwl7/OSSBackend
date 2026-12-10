import express from "express"
import mongoose from "mongoose"
import User from "./userModel.js"

import 'dotenv/config'



const app=express()


app.use(express.json())




const dbUrl=process.env.dbUrl
const port=process.env.port


const connectDb=async()=>{
  await mongoose.connect(dbUrl)
  console.log("db connected succesfully")
}



connectDb()


app.get("/",(req,res)=>{
 res.send("hello hiii hello ")


})

// Create a post Api to add a user in the DB

app.post("/user",async(req,res)=>{

    const data=req.body
    const newUser= await User.create(data)

    res.send(newUser)

})


// write a api to get all the user


app.get("/alluser",async(req,res)=>{
    
    const data= await User.find({})
    res.send(data)
})




app.listen(port,()=>{
    console.log(port)
})