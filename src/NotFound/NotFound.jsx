import { useNavigate } from "react-router";
import "./NotFound.css";
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="not-found">
      <h1 className="not-found__title">Страница не найдена</h1>
      <button className="not-found__back" onClick={() => navigate("/")}>
        На главную
      </button>
    </div>
  );
}
