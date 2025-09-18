const expenseTable=require("../models/expense")
const create=async (req,res) => {

    try {
        const data=req.body
        const result= await expenseTable.create(data)
        res.status(200).json({
            message:"created successfully",
            result
        })
        
    } catch (error) {
        res.status(500).json({
            message:"error",
            err:error.message

        })
        
    }

    
}



const view=async (req,res) => {

    try {
        const data=req.body
        const result=await expenseTable.find()
        res.status(200).json({
            message:"fetched",
            result
        })
    } catch (error) {
         res.status(500).json({
            message:"error",
            err:error.message

        })
        
    }
    
}

const update=async (req,res) => {

    try {
        const id=req.params.id
        const data=req.body

        const result=await expenseTable.findByIdAndUpdate(id,data,{new:true})
        res.status(200).json({
            message:"updated",
            result
        })

    } catch (error) {
         res.status(500).json({
            message:"error",
            err:error.message

        })
    }
    
}


const del=async (req,res) => {
    try {

         const data=req.params.id

        const result=await expenseTable.findByIdAndDelete(data,{new:true})
        res.status(200).json({
            message:"deleted",
            result
        })
        
    } catch (error) {
        res.status(500).json({
            message:"error",
            err:error.message

        })
    }
    
}
module.exports={
    create,view,update,del
}