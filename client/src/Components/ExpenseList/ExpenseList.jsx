import React from 'react'
import axios from 'axios'

function ExpenseList({expenses,onUpdate}) {
    const handleDelete=async (id)=>{
await axios.delete(`http://localhost:5000/expense/delete/${id}`)
onUpdate()
    }
  return (
    <div>
<table>
    <thead>
        <tr>
            <th>title</th>
            <th>amout</th>
            <th>category</th>
            <th>Date</th>
            <th>action</th>

        </tr>
    </thead>
   {expenses.map((exp)=>(
    <tr key={exp._id}>
        <td>{exp.title}</td>
        <td>{exp.amount}</td>
        <td>{exp.category}</td>
         <td>{new Date(exp.date).toLocaleDateString()}</td>
        <td>
<button onClick={()=>handleDelete(exp._id)}>delete</button>
        </td>
    </tr>
   ))}
</table>
    </div>
  )
}

export default ExpenseList
