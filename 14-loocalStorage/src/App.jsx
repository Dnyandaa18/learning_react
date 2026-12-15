const App = () => {
    localStorage.setItem("user", "dnyanda")
    console.log(localStorage.getItem("user"))
    // localStorage.removeItem("user")
  return (
    <div>App</div>
  )
}

export default App