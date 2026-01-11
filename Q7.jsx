import { useState } from "react";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", address: "" });

  const next = () => {
    if (!form.name && step === 1) return;
    setStep(s => s + 1);
  };

  return (
    <>
      {step === 1 && (
        <input
          placeholder="Name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
      )}
      {step === 2 && (
        <input
          placeholder="Address"
          onChange={e => setForm({ ...form, address: e.target.value })}
        />
      )}
      {step === 3 && <pre>{JSON.stringify(form)}</pre>}
      {step < 3 && <button onClick={next}>Next</button>}
    </>
  );
}
