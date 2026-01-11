import { useState } from "react";

export default function Skills() {
  const [skills, setSkills] = useState([]);

  const addSkill = () =>
    setSkills([...skills, { id: crypto.randomUUID(), name: "" }]);

  return (
    <>
      {skills.map(s => (
        <input key={s.id} />
      ))}
      <button onClick={addSkill}>Add</button>
    </>
  );
}
