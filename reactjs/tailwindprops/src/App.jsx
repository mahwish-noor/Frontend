import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'
function App() {
  const [count, setCount] = useState(0)
  let myobj = {
    "name":"mahwish",
    "age":23
  }
 
  let newArr = [1,2,3];
  /* Props make components reusable */
  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl '>TailWind CSS</h1>
      <Card username="chaiaurcode" someobj={newArr} btnText="Click Me"/>
      <Card username="hitesh"/>

    </>
  )
}

export default App
