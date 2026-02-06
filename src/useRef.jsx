import { useEffect, useRef, useState } from "react";
import "./App.css";
import {v4 as uuid} from 'uuid'

function UseRef() {
  const input = useRef("xyz")
  const uniqueVal = uuid()
  console.log(uniqueVal)
  

  function handleBtnClick(){
    input.current.click()
  }
  return (
    <>
     {/* <input ref={input} type="file" style={{display: "none"}} />
     <button onClick={handleBtnClick}>Upload user file</button> */}
    </>
  );
}

export default UseRef;
