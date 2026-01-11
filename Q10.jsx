import { useState } from "react";

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  const addToast = () => {
    const id = Date.now();
    setToasts(t => [...t, id]);
    setTimeout(() => {
      setToasts(t => t.filter(x => x !== id));
    }, 3000);
  };

  return (
    <>
      <button onClick={addToast}>Show</button>
      {toasts.map(t => <div key={t}>Toast</div>)}
    </>
  );
}
