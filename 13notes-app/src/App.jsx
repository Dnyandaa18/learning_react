
const App = () => {
  return (
    <div>
    <form className="p-10 justify-around flex flex-col gap-4">
    <input type='text' placeholder='Enter Notes Heading' className="border-2 p-5 rounded-2xl"/>
    <input type='text' placeholder='Enter Description' className="border-2 p-5 rounded-2xl"/>
    <button className="border-2 bg-black text-amber-50 font-bold p-5 rounded-2xl">Add Note</button>
    </form>
    </div>
  )
}

export default App