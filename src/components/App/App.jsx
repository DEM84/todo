import { useState } from 'react'
import { items } from '../../constants/index.jsx'

import Menu from '../Menu/Menu'
import List from '../List'

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import Button from '@mui/material/Button';

import './App.css'

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <>
      <Menu />
      <h1>Заголовок</h1>
      <List data={ items } />

      <div className="card">
        <Button variant="contained" color="primary" onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </Button>
      </div>
    </>
  )
}

export default App
