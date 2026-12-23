import { NavLink } from "react-router";

import "./Nav.css";
export default function Nav() {
  return (
    <nav className="nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "nav__link nav__link--active" : "nav__link"
        }
      >
        Главная
      </NavLink>
      <NavLink
        to="/users"
        className={({ isActive }) =>
          isActive ? "nav__link nav__link--active" : "nav__link"
        }
      >
        Пользователи
      </NavLink>
      <NavLink
        to="/context-demo"
        className={({ isActive }) =>
          isActive ? "nav__link nav__link--active" : "nav__link"
        }
      >
        Контекст
      </NavLink>
    </nav>
  );
}
