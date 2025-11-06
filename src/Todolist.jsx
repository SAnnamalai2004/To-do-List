import { useState } from "react";

export default function Todolist() {

    const [input, setInput] = useState("");
    const [List, setList] = useState([]);

    function addtask() {
        if (input) {

            setList([...List, input]);
            setInput("");
            
        }
    }

    function deleteTask(i) {
        setList(List.filter((_, index) => index !== i))
    }


    return (
        <div className="container">
            <h3>To-do List</h3>
            <div className="input-section">
                <input type="text"
                    value={input}
                    onChange={(c) => setInput(c.target.value)}
                    placeholder="Enter your task"
                />
                <button className="btn" onClick={addtask}>ADD</button>
            </div>

             <ul>
                {List.length === 0 ? (
                    <div className="empty-state">
                        No tasks yet. Add one above!
                    </div>
                ) : (
                    List.map((item, i) => (
                          <li key={i} className="task-item">
                            <span className="task-text">{item}</span>
                            <button className="del" onClick={() => deleteTask(i)}>
                                ×
                            </button>
                        </li>
                    ))
                )}
             </ul>
        </div>
    )







}


