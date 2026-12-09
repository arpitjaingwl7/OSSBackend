import express from "express"
import mongoose from "mongoose"

const app=express()

const dbUrl="mongodb+srv://arpitjainmits_db_user:OvtgiHMYqyIdHps4@cluster0.j84zdcj.mongodb.net/"
const connectDb=async()=>{
  await mongoose.connect(dbUrl)
  console.log("db connected succesfully")
}

connectDb()


app.get("/",(req,res)=>{
 res.send("hello hiii hello ")


})

app.get("/sayhello",(req,res)=>{
    res.send("sayy Hello")
    console.log(req)
})

app.listen(3002,()=>{
    console.log("server is running on port 3002")
})