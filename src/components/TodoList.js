import React from "react";

function TodoListSection({ todos, input, setInput, handleAdd, handleDelete }) {
  return (
    <div>
      <h2>To-do List</h2>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập công việc..."
      />
      <button onClick={handleAdd}>Thêm</button>
      <ul>
        {todos.map((item, idx) => (
          <li key={idx}>
            {item}{" "}
            <button onClick={() => handleDelete(idx)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoListSection;