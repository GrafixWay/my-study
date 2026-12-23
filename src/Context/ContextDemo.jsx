import { useState } from "react";
import ContextItem from "./ContextItem";
import { Count } from "./Count";
export default function ContextDemo() {
  const [count, setCount] = useState(0);
  return (
    <Count value={{ count, setCount }}>
      <ContextItem />
    </Count>
  );
}
