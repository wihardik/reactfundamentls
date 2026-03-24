import { useState } from "react";
import Button from "./button";
import Text from "./text";
import Input from "./input";

const App = () => {
  const [message, setmessage] = useState("hello hardik");

  const handlechangemessagefunction = () => {

    console.log("before update",message)
    setmessage((prev) => {
    if(prev=="hello hardik"){
        return "hello khushi"
    }
    else {
        return "hello hardik"
    }
    });
    console.log("after update",message);
  };
  return (
    <>
      <h1>{message}</h1>
      <Button handleChangeMessage={handlechangemessagefunction}>
        change messsage
      </Button>
    </>
  );
};

export default App;
