import "./Home.css";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Card from "../Card/Card";
import Counter from "../Counter/Counter";
import Toggle from "../Toggle/Toggle";
import NameInput from "../NameInput/NameInput";
import ContactForm from "../ContactForm/ContactForm";
import TodoList from "../TodoList/TodoList";

export default function Home() {
  const skills = [
    { name: "HTML", level: 5 },
    { name: "CSS", level: 5 },
    { name: "JS", level: 2 },
    { name: "React", level: 1 },
  ];
  return (
    <div className="home">
      <Card title="Обо мне." id="about">
        <About />
      </Card>
      <Card title="Навыки" id="skills">
        <Skills items={skills} />
      </Card>
      <Card title="Счётчик" id="counter">
        <Counter />
      </Card>
      <Card title="Переключатель" id="toggle">
        <Toggle />
      </Card>
      <Card title="Приветствие" id="greeting">
        <NameInput />
      </Card>
      <Card title="Форма" id="form">
        <ContactForm />
      </Card>
      <Card title="Задачи" id="todo">
        <TodoList />
      </Card>
    </div>
  );
}
