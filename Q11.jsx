import { useState } from "react";

export default function Copy() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("Hello");
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return <button onClick={copy}>{copied ? "Copied!" : "Copy"}</button>;
}
