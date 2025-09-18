const mongoose=require("mongoose")

const expenseSchema= new mongoose.Schema({
title:{
    required:true,
    type:String
},
amount:{
 required:true,
 type:String
},
category:{
    required:true,
    type:String
},
date:{
    required:true,
    type:Date,
    default:Date.now
}

})

module.exports=mongoose.model("expense",expenseSchema)