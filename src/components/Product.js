import React from "react";

function ProductCartSection({ products, cart, handleAddToCart, totalPrice }) {
  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price.toLocaleString()}đ{" "}
            <button onClick={() => handleAddToCart(p)}>Thêm vào giỏ</button>
          </li>
        ))}
      </ul>
      <h3>Giỏ hàng</h3>
      <ul>
        {cart.map((item, idx) => (
          <li key={idx}>
            {item.name} - {item.price.toLocaleString()}đ
          </li>
        ))}
      </ul>
      <div>
        <strong>Tổng tiền: {totalPrice.toLocaleString()}đ</strong>
      </div>
    </div>
  );
}

export default ProductCartSection;