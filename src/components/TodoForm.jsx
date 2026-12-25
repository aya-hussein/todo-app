import { useState } from "react";

const TodoForm=({ onAdd ,newTitle,setNewTitle,onEdit,prevID})=>{
    const [title, setTitle] = useState(newTitle);
    function handleSubmit(e) {
        e.preventDefault();
        if (title.trim() === "") {
                alert("Please Enter Task")
                return
        }
        if(newTitle === ""){
            onAdd(title.trim())
        }else{
            onEdit(prevID,title.trim())
        }
        setTitle("")
        setNewTitle("")
    }
    return(
        <form onSubmit={handleSubmit}>
            <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="input-form"
            />
            <button className="add-btn" type="submit">
                {newTitle === "" ? "Add" : "Edit"}</button>
        </form>
    )
}
export default TodoForm;