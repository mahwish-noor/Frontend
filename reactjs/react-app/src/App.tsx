// import ListGroup from "./components/ListGroup";
import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
function App() {

  // let items = ["New York","San Francisco","Tokyo","London","Paris"];
  // const handleSelectItem = (item: string) => {
    // console.log(item);
  // };
  const [alertvisible, setAlertVisibility] = useState(false);
  return(
     <div>
      {alertvisible && <Alert onClose={ () => setAlertVisibility(false)}>My Alert </Alert>}
        {/* Hello <span>World</span> */}
       
      {/* <ListGroup items={items} heading="Cities" onSelectItem={handleSelectItem}/> */}
      <Button color="success" onClick={() => setAlertVisibility(true)}>My Button Label</Button>
      </div>

  );
  
}

export default App; 