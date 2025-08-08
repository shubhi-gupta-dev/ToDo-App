import React, { useState } from "react";
import { IoIosAddCircle } from "react-icons/io";
import { TiDelete } from "react-icons/ti";
import { MdDeleteForever } from "react-icons/md";

const Todo = () => {
  const [data, setData] = useState();
  const [todos, setTodos] = useState([]);

  const writeTask = (e) => {
    setData(e.target.value);
    // console.log(data);
  };
  const addTask = () => {
    if (data !== "") {
      setTodos([...todos, data]);
      console.log(todos);

      setData(""); // clear input
    }
  };

  function deleteTask(index) {
    const updateTodo = todos.filter((ele, id) => {
      return index != id;
    })
    setTodos(updateTodo);
  }

  return (
    <div className="main-container">
      <div className="search-field">
        <input
          type="text"
          placeholder="Enter Your Task"
          className="search-input"
          onChange={writeTask}
          value={data}
        />
        <button className="search-btn" onClick={addTask}>
          <IoIosAddCircle />
        </button>
      </div>

      {todos != [] &&
        todos.map((todo, index) => {
          return (
            <div className="task-box" key={index}>
              <div className="list-item">{todo}</div>
              <div className="del-btn" onClick={()=>deleteTask(index)}>
                {/* <TiDelete /> */}
                <MdDeleteForever />
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Todo;
