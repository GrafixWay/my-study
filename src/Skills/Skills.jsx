import "./Skills.css";
import SkillItem from "../SkillItem/SkillItem";

export default function Skills({ items }) {
  return (
    <ul className="skills">
      {items.map((item) => (
        <SkillItem key={item.name} name={item.name} level={item.level} />
      ))}
    </ul>
  );
}
