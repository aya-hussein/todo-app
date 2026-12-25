import { useState } from 'react';
import TodoForm from './components/TodoForm';
import FilterTabs from './components/FilterTabs';
import TodoList from './components/TodoList';
import './App.css';

const App=()=>{
  const [todos, setTodos] = useState([
    { id: 1, title: "Learn useState", done: true ,priority:"medium"},
    { id: 2, title: "Build the Todo App", done: false ,priority:"low"},
    { id: 3, title: "Review Reactjs Session ", done: true ,priority:"high"},
    { id: 4, title: "Check All Lessons", done: true ,priority:"medium"},
    { id: 5, title: "Answer 10 Questions of HTML", done: false ,priority:"low"}
  ]);
  const [filter, setFilter] = useState("all")
  function addTodo(title) {
    setTodos([...todos, { id: Date.now(), title, done: false ,priority:"low"}]);
  }
  function toggleTodo(id) {
    setTodos(todos.map((t)=>t.id === id ? {...t,done:!t.done} : t))
  }
  function deleteTodo(id) {
    setTodos(todos.filter((t)=> t.id !== id))
  }
  function editTodo(id,title){
    setTodos(todos.map((t)=>t.id === id ? {...t,title:title} : t))
  }
  function changePriority(id,priority){
    setTodos(todos.map((t)=>t.id === id ? {...t,priority:priority} : t))
  }
  function deleteCompletedTodos(){
    setTodos(todos.filter((t)=> t.done !== true))
  }
  function deleteTodos() {
    setTodos([])
  }
  function sortTasks(){
    setTodos(todos.sort((a)=>a.done ? 1 : -1).map((t)=>t))
  }
  const visibleTodos = todos.filter((t) =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true
  )
  const leftCount = todos.filter((t) => !t.done).length;
  const doneCount = todos.filter((t) => t.done).length;
  const [newTitle,setNewTitle] = useState("")
  const [prevID,setPrevID] = useState("")
  function handleDoubleClick(todo){
    setNewTitle(todo.title)
    setPrevID(todo.id)
  }
  return(
    <div className="app">
      <div className='box-color'>
        <p className="point" style={{color:"orange"}}>⬮ Low</p>
        <p className="point" style={{color:"blue"}}>⬮ Medium</p>
        <p className="point" style={{color:"red"}}>⬮ High</p>

      </div>
      <h1> My Tasks ✅ </h1>
      <TodoForm onAdd={addTodo} key={newTitle} newTitle={newTitle} setNewTitle={setNewTitle} onEdit={editTodo} prevID={prevID}/>
      <FilterTabs filter={filter} leftCount={leftCount} doneCount={doneCount} onFilterChange={setFilter} todos={visibleTodos}/>
      <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} onDoubleClick={handleDoubleClick} changePriority={changePriority} sortTasks={sortTasks}/>
      {todos.length >0 ? <p>{leftCount} tasks left</p> : <p>No tasks yet ❤</p>}
      <button onClick={deleteCompletedTodos}>Clear completed</button>
      <button onClick={deleteTodos}>Clear All Tasks</button>
    </div>
  )
}
export default App;