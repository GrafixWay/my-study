import { useState } from "react";
import "./Toggle.css";
export default function Toggle() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="toggle">
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Скрыть" : "Показать"}
      </button>
      {isOpen && <p>секретный текст</p>}
    </div>
  );
}
