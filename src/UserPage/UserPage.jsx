import { Link, useNavigate, useParams } from "react-router";

import "./UserPage.css";
import { useEffect, useState } from "react";
export default function UserPage() {
  const { id } = useParams();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const load = async () => {
      setError(null);
      setLoading(true);
      setUser(null);
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`,
        );
        if (!response.ok) {
          throw new Error("Такого пользователя нет");
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);
  return (
    <div className="user-page">
      <h1>Пользователь №{id}</h1>
      {user && (
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <p>{user.website}</p>
          <p>{user.phone}</p>
          <p>{user.address.city}</p>
        </div>
      )}
      {error && <p className="user-page__error">{error}</p>}
      {loading && <p className="user-page__loading">Загрузка...</p>}
      <Link to={`/users/${Number(id) - 1}`}>Предыдущий</Link>
      <br />
      <Link to={`/users/${Number(id) + 1}`}>Следующий</Link>
      <br />
      <button onClick={() => navigate("/users")} className="user-page__back">
        Назад
      </button>
    </div>
  );
}
