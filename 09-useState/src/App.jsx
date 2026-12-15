import { useState } from "react";

const App = () => {
  const [name, setName] = useState({ user: "Dnyanda", age: 20 });

  const changeName = () => {
    setName((previousName) => ({
      ...previousName,
      user: "Dandaaa",
    }));
  };

  const [num, setNum] = useState(0);

  function increase() {
    setNum((previousNum) => previousNum + 1);
  }

  function decrease() {
    setNum((previousNum) => previousNum - 1);
  }

  return (
    <div>
      <h2>Hello {name.user}! Age: {name.age}</h2>
      <button onClick={changeName}>Change name</button>
      <h1>{num}</h1>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </div>
  );
};

export default App;
