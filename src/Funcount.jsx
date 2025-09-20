import React, { useState } from 'react'

function Funcount() {

    const a=10
    const[message,setMessage]= useState("click a button");
    const handleHelloClick =()=>{
        setMessage("Hello Button Clicked!");
    };
    const handleByeClick=()=>{
        setMessage("Bye Button Clicked!");
    };

  return (
    <div>
      <h1>{message}</h1>
      <div>
          <button onClick={handleHelloClick}>Say Hello</button>

          <button onClick={handleByeClick}>Say Bye</button>
      </div>
      
    </div>
  );
}

export default Funcount
