import { useState } from "react";

const Input = (props) => {
  const [input, setinput] = useState("");

  return (
    <>
      <p>{props.label}</p>
      <input
        value={input}
        onChange={(e) => {
          setinput(e.target.value);
        }}
      />
      ;
    </>
  );
};

export default Input;
