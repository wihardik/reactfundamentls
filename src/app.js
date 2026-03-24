import { useState } from "react";
import Button from "./button";
import Text from "./text";
import Input from "./input";

const App = () => {
  const handlepasscustomfunction = () => {
    console.log("this is custom passed function ");
  };
  const [data, setdata] = useState([
    { id: "a", text: "apple" },
    { id: "b", text: "banana" },
    { id: "c", text: "cherry" },
  ]);

  const removeitemfromlist = () => {
    setdata((prev) => prev.slice(1));
  };

  return (
    <>
      {data.map((item, index) => (
        <div key={index}>
          {" "}
          <Text>{item.text}</Text>
          <Input>ds</Input>

          <Text>{item.id}</Text>
        </div>
      ))}
      <Button onclick={removeitemfromlist}>remove data</Button>
    </>
  );
};

export default App;
