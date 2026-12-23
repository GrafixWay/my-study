import { useContext } from "react";
import { Count } from "./Count";
import ContextButton from "./ContextButton";

export default function ContextText() {
  const { count } = useContext(Count);
  return (
    <>
      {count}
      <ContextButton />
    </>
  );
}
