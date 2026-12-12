import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ImageUploader from './components/ImageUploader'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ImageUploader/>
    </>
  )
}

export default App
