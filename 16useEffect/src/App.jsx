import { useEffect, useState } from "react"
const App = () => {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  useEffect(function(){
    console.log("Use effect is running");
  }, [a,b] )

  return (
    <div>
    <h3>A is {a}.</h3>
    <h3>B is {b}.</h3>
      <button onClick={ () => {
        setA(a+1);
      } }> Change A </button>

      <button onClick={ () => {
        setB(b+1);
      }}> Change B </button>
    </div>
  )
}

export default App