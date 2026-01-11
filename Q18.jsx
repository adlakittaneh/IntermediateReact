import { useState } from "react";

export default function Profile() {
  const [name, setName] = useState("Ali");

  const save = async () => {
    const prev = name;
    setName("New Name");
    try {
      throw new Error();
    } catch {
      setName(prev);
    }
  };

  return <button onClick={save}>{name}</button>;
}
