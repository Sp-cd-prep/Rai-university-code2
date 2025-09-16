import React, { useMemo, useState, useCallback ,useEffect} from 'react';
import Counter from './components/Counter';
console.log(useCallback);
function App() {
  const [number, setNumber] = useState(0);
  const [otherValue, setOtherValue] = useState(0);

  // Simulate an expensive calculation
 

  // Calculate result every time component renders

  const handleClick=useCallback(()=>{
    console.log("button clicked");
  },[])

  console.log("Component re-rendered");

  return (
    <div>
      <p>Number: {number}</p>
      <button onClick={() => setNumber(number + 1)}>Increment Number</button>

      <p>othervalue: {otherValue}</p>
      <button onClick={() => setOtherValue(otherValue + 1)}>Increment Other Value</button>

      <Counter handleClick={handleClick}/>
    </div>
  );
}

export default App;