import React from 'react'
import { useState } from 'react'
import axios from 'axios'

function ExpenseForm({onAdd}) {
    const [data,setData]=useState({title:" ",amount:" ",category:" "})

    function handleChange(e){
        setData({...data,[e.target.name]:e.target.value})
    }
     const handleSubmit = async () => {

         await axios.post("http://localhost:5000/expense/create",{
             ...data,
    amount: Number(data.amount) || 0,
         })
         setData({title:"",amount:" ",category:" "})
onAdd()
        
     }
  return (
    <>
      <input type="text" name="title" placeholder='title' onChange={handleChange} value={data.title}/>
      <input type="text"  name="amount" placeholder='amount'  onChange={handleChange} value={data.amount}/>
      <input type="text"  name="category" placeholder='category'   onChange={handleChange} value={data.category}/>
      <button onClick={handleSubmit}>submit</button>


    </>
  )
}

export default ExpenseForm
