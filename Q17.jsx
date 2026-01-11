import { useEffect } from "react";

export default function Shortcut() {
  useEffect(() => {
    const handler = e => {
      if (e.ctrlKey && e.key === "k") alert("Open search");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return null;
}
