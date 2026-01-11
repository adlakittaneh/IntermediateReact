import { useState } from "react";

export default function Upload() {
  const [img, setImg] = useState(null);

  return (
    <>
      <input
        type="file"
        accept="image/*"
        onChange={e => setImg(URL.createObjectURL(e.target.files[0]))}
      />
      {img && <img src={img} width={100} />}
    </>
  );
}
