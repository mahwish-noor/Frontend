
// import { Fragment } from "react";
// import { MouseEvent } from "react";
import { useState } from "react";

//{ items: [], heading: string }
interface Props{
  items: string[];
  heading: string;
  onSelectItem: (item: string)=>void;
}

function ListGroup({items , heading, onSelectItem}: Props) {
  // let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];
  //   items =[];
  //   const message = items.length === 0 ? <p> No item found </p> : null;
  //   const getMessage = () =>{
  //         return items.length === 0 ? <p>No item found</p> : null;
  //   }

  // let selectedIndex = 0;
  // let selectedIndex = useState(-1);                    // hook is a function that allows us to tap into built-in features in react.js
  const [selectedIndex,setSelectedIndex] = useState(-1);  

  // Event Handler
  // const handleClick = (event: MouseEvent) => console.log(event);
  if (items.length === 0)
    return (
      <>
        <h1>{heading}</h1>0
        <p>No item found</p>
      </>
    );

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p> No item found </p>}
      {/* {getMessage()} */}
      {/* { message } */}
      <ul className="list-group">
        {items.map((item,index) => (
          <li
            className = { selectedIndex === index ? "list-group-item active":"list-group-item"}
            key={item}
            onClick={ () => {setSelectedIndex (index);
            onSelectItem(item);
             }}
            // onClick={ handleClick }
            // onClick={(event: MouseEvent) => console.log(event)}
          >
            {item}
          </li>
        ))}
      </ul>
      {/* <li className="list-group-item">An item</li>
            <li className="list-group-item">A second item</li>
            <li className="list-group-item">A third item</li>
            <li className="list-group-item">A fourth item</li>
            <li className="list-group-item">And a fifth one</li> */}
    </>
  );
}
export default ListGroup;
