import React from "react";
import { useState } from "react";
function App() {
  /* You will need to use many state to keep the inut values and other needs */

  /* You will need some function to handle the key pressed and button events */
  const[A,setA] = useState("");
  const[B,setB] = useState("");
  const[sum,setSum] = useState("");
  function handleCompute(){
    if(Number.isInteger(Number(A)) && Number.isInteger(Number(B))){
      return setSum(Number(A) + Number(B));
    }
    else{setSum("A and B would INT")}
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input value={A} onChange={(e) => setA(e.target.value)} />

      <label>B =</label>
      <input value={B} onChange={(e) => setB(e.target.value)} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={sum}/>
      <button onClick={handleCompute}>Compute</button>
    </main>
  );
}

export default App;
