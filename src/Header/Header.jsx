import "./Header.css";
export default function Header({ name, role }) {
  return (
    <header className="header">
      <h1 className="header__title">
        {name}, {role}
      </h1>
      <nav className="header__nav">
        <a className="header__link" href="#about">
          Обо мне
        </a>
        <a className="header__link" href="#skills">
          Навыки
        </a>
      </nav>
    </header>
  );
}
