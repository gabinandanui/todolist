import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddToDo from './components/AddToDo'
import DisplayToDoList from './components/DisplayToDoList'

function App() {

  const [inputValue, setInputValue] = useState("");
  const [list, SetList] = useState([]);
  const [user, Setuser] = useState();
  const [priority, Setpriority] = useState();
  const handleClick = () => {
    console.log(inputValue)
    if (inputValue.trim() !== "") {
      const updateList = [...list, { id: Date.now().toString(), task: inputValue, user: user, priority: priority }]
      console.log(updateList)
      SetList(updateList);
      setInputValue('')
    }
  }
  const handleDelete = (id) => {
    console.log(list)
    const deletedUpdate = list.filter((item, i, arr) => {
      return (item.id !== id)
    })
    SetList(deletedUpdate);
  }
  const handleChange = (e) => {
    const eventText = e.target.value;
    setInputValue(eventText);
    console.log(eventText)
  }
  const handleSelectUser = (value) => {
    Setuser(value);
  }
  const handleSelectPriority = (value) => {
    Setpriority(value);
  }

  const userList = ['Abinandan', 'Rajmitha', 'Dhanvitha'];
  const priorityList = ['Critical','High', 'Medium', 'Low'];

  return (
    <>
      <AddToDo handleChange={handleChange} handleClick={handleClick} inputValue={inputValue} handleSelectUser={handleSelectUser} handleSelectPriority={handleSelectPriority} userList={userList} priorityList={priorityList}/>
      <DisplayToDoList list={list} handleDelete={handleDelete} user={user} priority={priority}/>
    </>
  )
}

export default App
