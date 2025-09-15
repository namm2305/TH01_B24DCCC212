import React, { useState } from "react";
import TodoList from "./components/TodoList";
import ColorPick from "./components/ColorPick";
import Product from "./components/Product";
import Post from "./components/Post";
import Quiz from "./components/Quiz"; 

function App() {
  // Bai1
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const handleAdd = () => {
    if (input.trim() !== "") {
      setTodos([...todos, input]);
      setInput("");
    }
  };
  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // bai2
  const [color, setColor] = useState("");

  // bai3
  const products = [
    { id: 1, name: "Áo Thun", price: 100000 },
    { id: 2, name: "Quần Jean", price: 150000 },
    { id: 3, name: "Túi ", price: 80000 },
  ];
  const [cart, setCart] = useState([]);
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // bai4
  const posts = [
    { id: 1, text: "React rất thú vị!" },
    { id: 2, text: "Học lập trình mỗi ngày." },
    { id: 3, text: "Bạn thích bài viết này chứ?" },
  ];

  return (
    <div>
      <TodoList
        todos={todos}
        input={input}
        setInput={setInput}
        handleAdd={handleAdd}
        handleDelete={handleDelete}
      />
      <ColorPick color={color} setColor={setColor} />
      <Product
        products={products}
        cart={cart}
        handleAddToCart={handleAddToCart}
        totalPrice={totalPrice}
      />
      <h2>Bài viết</h2>
      {posts.map((post) => (
        <Post key={post.id} text={post.text} />
      ))}
      <Quiz /> {}
    </div>
  );
}

export default App;