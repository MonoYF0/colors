import { useState } from "react";
const Colors = () => {
  const [color, setColor] = useState("");
  const display = document.getElementById("display");
  function changeColor(e) {
    setColor(e.target.value);
  }
  return (
    <div className="flex flex-col justify-center items-center bg-gray-200 h-screen">
      <div
        style={{ backgroundColor: color }}
        id="display"
        className="p-50  border rounded-lg font-bold text-xl  "
      >
        {color ? color : "Empty value"}
      </div>
      <input
        onChange={(e) => changeColor(e)}
        type="text"
        placeholder="Add color name"
        className="bg-white border rounded-lg mx-auto p-2 outline-none mt-10"
      />
    </div>
  );
};

export default Colors;
