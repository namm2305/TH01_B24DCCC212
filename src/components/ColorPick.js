import React from "react";
import ColorBox from "./ColorBox";

function ColorPickerSection({ color, setColor }) {
  return (
    <div>
      <h2>Bộ chọn màu</h2>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("blue")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>
      <div style={{ marginTop: 20 }}>
        <ColorBox color={color} />
      </div>
    </div>
  );
}

export default ColorPickerSection;