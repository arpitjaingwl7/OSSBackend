import express from "express"

const app = express();


app.get("/",(req,res)=>{
 
    res.send("Hiiiii")
})

app.listen(3001,()=>{
    console.log("app running on 3001")
})

