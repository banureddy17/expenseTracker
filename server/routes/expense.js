const express=require("express")
const router=express.Router()
const expenseController=require("../controller/expense.controllers")
router.post("/create",expenseController.create)
router.get("/view",expenseController.view)
router.put("/update/:id",expenseController.update)
router.delete("/delete/:id",expenseController.del)


module.exports=router
