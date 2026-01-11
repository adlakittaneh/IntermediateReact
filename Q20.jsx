import { useState } from "react";

export const useToggle = initial => {
  const [value, setValue] = useState(initial);
  return [value, () => setValue(v => !v), () => setValue(true), () => setValue(false)];
};
