import { useState } from 'react'
import { items } from '../../constants/index.jsx'

import Menu from '../Menu/Menu'
import List from '../List'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Menu />
      <hr />
      <List data={ items } />


      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>



    </>
  )
}

export default App
