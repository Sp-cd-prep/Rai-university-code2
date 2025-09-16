// import React from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { increment,decrement,reset } from '../features/countSlice'

// const Counter = () => {

//     const counter = useSelector((state)=>state.count)
//     const dispatch = useDispatch()

//     const handleIncrement=()=>{
//         dispatch(increment())
//     }
//     const handleDecrement=()=>{
//         dispatch(decrement())
//     }

//     const handleReset=()=>{
//         dispatch(reset())
//     }

//   return (
//     <>
//     <h1>{counter}</h1>
//     <button onClick={handleIncrement}>+</button>
//     <button onClick={handleDecrement}>-</button>
//     <button onClick={handleReset}>reset</button>
//     </>
//   )
// }

// export default Counter

import React from 'react'

const Counter = ({handleClick}) => {

  
  console.log("child render");
  return (
    <div>
      <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default Counter