import { useState } from "react";

export default function Accordion() {
  const [openId, setOpenId] = useState(null);

  const items = [
    { id: 1, q: "Q1", a: "A1" },
    { id: 2, q: "Q2", a: "A2" },
  ];

  return items.map(item => (
    <div key={item.id}>
      <h4 onClick={() => setOpenId(openId === item.id ? null : item.id)}>
        {item.q}
      </h4>
      {openId === item.id && <p>{item.a}</p>}
    </div>
  ));
}
