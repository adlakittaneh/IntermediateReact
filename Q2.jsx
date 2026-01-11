import { useRef, useState } from "react";

export default function Inputs() {
  const [value, setValue] = useState("");
  const inputRef = useRef();

  const readUncontrolled = () => {
    alert(inputRef.current.value);
  };

  return (
    <>
      <input value={value} onChange={e => setValue(e.target.value)} />
      <input ref={inputRef} />
      <button onClick={readUncontrolled}>Read</button>
    </>
  );
}
