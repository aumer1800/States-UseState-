import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

/*UseState: This is use to declare StateVariable and its Setter Funtion
            Just like array destruction contain two values
            1.. StateVariable
            2.. StateVariable setter Function*/
function App() {
  const originalnumber=1200
  const [num, setNum] = useState(originalnumber) // num contain 1200

  const increment = () => {
    setNum((prevnum) => {
      return prevnum + 1
    })
  }

  const decrement = () => {
    setNum((prevnum) => {
      return prevnum - 1
    })
  }


  const original = () => {
    setNum((prevnum) => {
      return originalnumber
    })
  }



  return (
    <>
      <div className="card">
        <h1>useState</h1>
        <p>We use <b><i>useState</i></b> in React to store and manage data (state) in a component. It lets the component remember values and update the UI when those values change.</p>
        <h2>{num}</h2>
        <div className="buttons_area">
          <button className='btn-red' onClick={decrement}>Remove One Number</button>
          <button className='btn' onClick={original}>Original Number</button>
          <button className='btn-green' onClick={increment}>ADD One Number</button>
          <img src='/vite.svg' />
        </div>
      </div>
    </>
  )
}

export default App
