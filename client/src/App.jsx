import axios from 'axios';
import './App.css';
import ExpenseForm from './Components/ExpenseForm/ExpenseForm';
import ExpenseList from './Components/ExpenseList/ExpenseList';
import { useState,useEffect } from 'react';
function App() {
const [formData,setFormData]=useState([])
  const fetchExpense=async () => {

   const res= await axios.get("http://localhost:5000/expense/view")
   setFormData(res.data.result)
    
  }
useEffect(()=>{
fetchExpense()
},[formData])
  return (
    <div className="App">
      <h1>Expense Tracker</h1>
      <ExpenseForm onAdd={fetchExpense}/>
      <ExpenseList expenses={formData} onUpdate={fetchExpense}/>

    </div>
  );
}

export default App;
