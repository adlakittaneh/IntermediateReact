import { useEffect, useState } from "react";

export default function Theme() {
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return <button onClick={() => setDark(d => !d)}>Toggle</button>;
}
