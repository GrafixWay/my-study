import "./Card.css";

export default function Card({ title, id, children }) {
  return (
    <section className="card" id={id}>
      <h2 className="card__title">{title}</h2>
      {children}
    </section>
  );
}
