require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')

app.use(express.json())
app.use(cors())

app.get("/",(req,res)=>{
    res.send({message: "Hello World"})
})


app.listen(5000,()=>{
    console.log("Server running on port 5000")
})