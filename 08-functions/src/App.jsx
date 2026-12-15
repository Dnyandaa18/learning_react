const App = () => {
  const mousenter = () => {
    console.log("Button is hovered");
  };

  function inputchanging(val){
    console.log(val)
  }

  return (
    <div>
      <button
        onClick={function () {
          console.log("Button is clicked");
        }}
      >
        Click here.
      </button>
      <button onMouseEnter={mousenter}>Enter mouse</button>

      <br />

      <input onChange={function(elem){
        inputchanging(elem.target.value)
      }}type="text" placeholder="Enter your name" />

    </div>
  );
};

export default App;
