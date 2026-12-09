import './App.css'
import {Bookmark} from 'lucide-react'

const App = () => {
  return (
    <div className="parent">
      <div className='card'>

        <div className='top'>
          <img src="https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" 
          alt="Amazon Logo" />
          <button>Save <Bookmark /></button>
        </div>

        <div className='middle'>
          <h3>Amazon <span>5 day ago</span> </h3>
          <h2>Senior UI/UX designer</h2>
        </div>
         <h4>Part time</h4>
         <h4>Senior level</h4>

        <div className='bottom'>

        </div>

      </div>
    </div>
  )
}

export default App
