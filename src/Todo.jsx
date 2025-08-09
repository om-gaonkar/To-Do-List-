import { useEffect, useState } from 'react'
import './Todo.css'

function Todo() {
    const [userInput, setUserInput] = useState("");
    const [todoList, setTodoList] = useState([]);

    useEffect(() => {
        const savedTodos = JSON.parse(window.localStorage.getItem("todos")) || [];
        setTodoList(savedTodos)
    }, [])


    function handleChange(e) {
        setUserInput(e.target.value)
    }

    function handleClick(e) {
        e.preventDefault()
        if (userInput) {
            setTodoList((todoList) => {
                const updatedList = [...todoList, userInput];
                console.log(updatedList)
                setUserInput('')
                savetolocalStorage(updatedList)
                return updatedList;
            })
        }
    }

    function savetolocalStorage(updatedList) {
        const todoListJson = JSON.stringify(updatedList) || "[]";
        window.localStorage.setItem("todos", todoListJson);
    }

    function deleteTodo(i) {
        const deletedItems = todoList.filter((list, id) => {
            return i != id;
        })
        // const deletedItems = todoList.splice(i, 1)
        setTodoList(deletedItems)
        savetolocalStorage(deletedItems)
        console.log(todoList)
    }

    function todoStatus() {
    }

    return (
        <>
            <div className="main">
                <div className="container">
                    <h1 className='heading'>To-Do-List</h1>
                    <div className='todoInput'>
                        <input type="text" placeholder="Add your Task" value={userInput} onChange={handleChange} />
                        <button onClick={handleClick}>Add</button>
                    </div>

                    <ul className="ulList"  >
                        {todoList != [] && todoList.map((data, i) => {
                            return (<>
                                <li className='todoList' key={i}>
                                    <input className='todoData' type="checkbox" id='listId' onChange={todoStatus} />
                                    <label className='todoLabel' htmlFor="listId" >{data}</label>
                                    <button className='todoButton' onClick={() => { deleteTodo(i) }}>Delete</button>
                                </li>
                            </>)
                        })}
                    </ul>
                </div>
            </div>
        </>
    )
}
export default Todo