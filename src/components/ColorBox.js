import React from "react";

function ColorBox({ color }) {
  return (
    <div
      style={{
        width: 100,
        height: 100,
        backgroundColor: color || "white",
        border: "1px solid #131212ff",
      }}
    ></div>
  );
}

export default ColorBox;