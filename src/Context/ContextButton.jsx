import { useContext } from "react";
import { Count } from "./Count";

export default function ContextButton() {
  const { setCount } = useContext(Count);
  return <button onClick={() => setCount((prev) => prev + 1)}>Button</button>;
}
