import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./UserList.css";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response.ok) {
          throw new Error("Ошибка: " + response.status);
        }
        const data = await response.json();
        // setUsers(data.slice(1, 4));
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);
  return (
    <div className="user-list">
      {loading && <p className="user-list__loading">Загрузка...</p>}
      {error && <p className="user-list__error">{error}</p>}
      <ul className="user-list__items">
        {users.map((user) => (
          <li key={user.id} className="user-list__item">
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
