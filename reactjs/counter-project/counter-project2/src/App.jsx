import './App.css'

function App() {
  let counter = 15 

  return (
    <>
        <h1>Chai aur React</h1>
        <h2>Count value: {counter}</h2>

        <button onClick={addValue}>Add Value</button>
        <br />
        <button>Remove Value</button>

      

      
    </>
  )
}

export default App
