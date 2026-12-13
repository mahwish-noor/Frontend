import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import {jsx as _jsx} from "react/jsx-runtime"
import 'bootstrap/dist/css/bootstrap.css';


function MyApp(){
  return(
    <div>
      <h1>Custom App!</h1>
    </div>
  )
}

// another way to render these functions is to create them as objects -

const anotherElement = (
  <a href = "https://google.com" target ='_blank'> Visit Google </a>
)



const anotherUser = "Chai aur React"


// evaluated expression can be done using jsx also instead of using createElement
const reactElement = React.createElement(
  'a',
  {href: 'https://google.com', target: '_blank'},
  'Click to visit google',
  anotherUser
)

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(reactElement
  // <React.StrictMode>
    // <App />
    /* <MyApp/> */
    
  // </React.StrictMode>,
)