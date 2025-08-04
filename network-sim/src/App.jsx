import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NetworkSim from './components/NetworkSim'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NetworkSim/>
    </>
  )
}

export default App
