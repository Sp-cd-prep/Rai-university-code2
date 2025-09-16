import React from 'react'
import useCustomHook from './useCustomHook'

const SecondComp = () => {
    const ClickedAgain = useCustomHook(10,"second Component")
  return (
    <div>
        <button onClick={ClickedAgain}>Clicked Again</button>
    </div>
  )
}

export default SecondComp