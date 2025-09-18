const express = require('express')
const mongoose=require("mongoose")
const cors=require("cors")
const app = express()
const port = 5000
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())



const expenseRouter=require("./routes/expense")
app.use("/expense",expenseRouter)

mongoose.connect("mongodb://localhost:27017/expensetracker")
.then(()=>{
    console.log("connected successfully")
        app.listen(port,()=>{
console.log(`server listening on ${port}`)
        })
})

.catch(()=>{
    console.log("error in connection");
    
})
