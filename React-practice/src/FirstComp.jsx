import React from 'react'
import useCustomHook from './useCustomHook'

const FirstComp = () => {
    const clicked = useCustomHook(0,"First Component");
  return (
    <div>
        <h1>Counter App</h1>
        <br/>
        <button onClick={clicked}>Click</button>
    </div>
  )
}

export default FirstComp