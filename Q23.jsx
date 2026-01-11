import React from "react";

export default React.memo(function Item({ onClick }) {
  return <button onClick={onClick}>Item</button>;
});
