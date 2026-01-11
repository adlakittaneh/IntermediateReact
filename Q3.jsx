import { useEffect, useState } from "react";

export default function DebouncedSearch() {
  const [text, setText] = useState("");

  useEffect(() => {
    const id = setTimeout(() => {
      console.log("Search:", text);
    }, 400);

    return () => clearTimeout(id);
  }, [text]);

  return <input onChange={e => setText(e.target.value)} />;
}
