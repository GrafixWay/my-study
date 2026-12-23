import { useState } from "react";
import "./NameInput.css";
export default function NameInput() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  return (
    <div className="name-input">
      <input
        type="text"
        value={name}
        placeholder="Имя"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        value={city}
        placeholder="Город"
        onChange={(e) => setCity(e.target.value)}
      />
      {name && city && (
        <p>
          Привет, {name} из {city}!
        </p>
      )}
    </div>
  );
}
