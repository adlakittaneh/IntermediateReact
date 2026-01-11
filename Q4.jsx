import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <>
      <input
        type="number"
        value={step}
        onChange={e => setStep(Number(e.target.value) || 1)}
      />
      <button onClick={() => setCount(c => c + step)}>+</button>
      <p>{count}</p>
    </>
  );
}
