import { createContext, useContext, useState } from "react";

const TabsContext = createContext();

export function Tabs({ children }) {
  const [value, setValue] = useState(0);
  return (
    <TabsContext.Provider value={{ value, setValue }}>
      {children}
    </TabsContext.Provider>
  );
}
