import { useState } from "react";
import "./ContactForm.css";
export default function ContactForm() {
  const [name, setName] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name);
  };
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        placeholder="Имя"
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Отправить</button>
    </form>
  );
}
