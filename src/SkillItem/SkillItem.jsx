import "./SkillItem.css";
export default function SkillItem({ name, level }) {
  return (
    <li className="skill-item">
      {name} {"★".repeat(level)}
    </li>
  );
}
