import { useState } from "react";
import "./TodoList.css";

export default function TodoList() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, text: "Выучить map", done: false },
    { id: 2, text: "Выучить filter", done: false },
    { id: 3, text: "Сделать todo", done: false },
  ]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };
  return (
    <div className="todo-list">
      <form className="todo-list__form" onSubmit={handleSubmit}>
        <input
          className="todo-list__input"
          type="text"
          value={text}
          placeholder="Задача"
          onChange={(e) => setText(e.target.value)}
        />
        <button className="todo-list__button" type="submit">
          Добавить
        </button>
      </form>
      <ul className="todo-list__items">
        {todos.map((todo) => (
          <li
            className={
              todo.done
                ? "todo-list__item todo-list__item--done"
                : "todo-list__item"
            }
            key={todo.id}
          >
            {todo.text}
            <button
              type="button"
              className="todo-list__delete"
              onClick={() => handleDelete(todo.id)}
            >
              Удалить
            </button>
            <button
              type="button"
              className="todo-list__toggle"
              onClick={() => handleToggle(todo.id)}
            >
              Готово
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
