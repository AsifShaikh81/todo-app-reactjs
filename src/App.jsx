import { useState } from 'react'
import './App.css'
import { getLocalStorageData, setLocalStorageData } from './Component/LocalStorage';
// import TodoInput from './Component/TodoInput'
// import TodoList from './Component/TodoList'
function App() {
  const [inputText,setInputText] = useState()

  const [add, setAdd] = useState(()=>getLocalStorageData() || []);
 const addList = ()=>{
  setAdd([...add, inputText])
 }
  
 // set local storage
//  JSON.stringify(add) - converting array to string 
   setLocalStorageData(add)
 {/* ----------------------------delete logic-------------------------- */}
 const deleteItem = (index) => {
  setAdd(add.filter((_, i) => i !== index));
};



  return (
    <>
    <div className="parentCont">
      <div className="childCont">
     <h1>ToDo App</h1>
     <input type="text" placeholder='Enter task' onChange={(e)=>setInputText(e.target.value)} value={inputText}/>     
     <button onClick={addList}>+</button>
    
     {/* --------------------------------------------------------------------------------- */}
     <ul >
      {add.map((item,index)=>(
        
        <li key={index} className='todoItem'>
        <span>{item}</span>
        <button  onClick={() => deleteItem(index)} className="fa-solid fa-trash trashBtn"  ></button>
        </li>
  
        
        
      ))}
     </ul>
</div>
</div>
    </>
  )
}

export default App
