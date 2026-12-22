import { useState, useCallback, useEffect, useRef } from 'react'
// import './App.css'

function App() {
  const [length,setLength] = useState(8);
  const [numberAllowed,setNumberAllowed] = useState(false);
  const [charAllowed,setCharAllowed] = useState(false);
  const [password,setPassword] = useState("");

  // useRef hook
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+-=[]{}|;:',.<>?/~`"
    for (let i = 1; i <= length; i++) { //loop memoization and storing it in cache
      let char = Math.floor(Math.random() * str.length + 1) // this generates a random index of the character
       pass += str.charAt(char);
      
    }
    setPassword(pass) //reading the pass

  },[length,numberAllowed,charAllowed,setPassword]) //here setPassword is for memoization and optimization that it takes it's value and stores it in the cache memory

const copyPasswordToClipboard = useCallback(() => {
  passwordRef.current?.select();
  passwordRef.current?.setSelectionRange(0,3); // for better UI experience where it selects and shows what has been copied to clipboard
  window.navigator.clipboard.writeText(password)
}, [password])

useEffect(() => {
  passwordGenerator()
}, [length, numberAllowed, charAllowed, passwordGenerator])
return (
  <div className="min-h-screen bg-black flex justify-center items-center px-4">

    <div className="w-full max-w-2xl mx-auto shadow-md rounded-xl p-6 bg-gray-800">

      <h1 className="text-white text-2xl text-center mb-3">
        Password Generator
      </h1>

      <div className="flex rounded-lg overflow-hidden">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-3 px-4 bg-white text-gray-900 text-lg"
          placeholder="Password"
          readOnly ref={passwordRef}
        />
        <button onClick= {copyPasswordToClipboard} className='outline-none bg-blue-700 text-white px-5 py-0.5 shrink-0'>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e) => {setLength(e.target.value)}}/>
          <label>Length:{length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" id="numberInput" defaultChecked={numberAllowed} onChange={() => {
            setNumberAllowed((prev) => !prev);
          }} />
          <label htmlFor='numberInput'>Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" id="characterInput" defaultChecked = {charAllowed} onChange={() => {
            setCharAllowed((prev) => !prev);
          }} />
          <label htmlFor="characterInput">Characters</label>
        </div>
      </div>
    </div>

  </div>
)

}

export default App
