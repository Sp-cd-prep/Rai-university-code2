import React, { useEffect, useState } from 'react'

const useCustomHook = (initialvalue,componentName) => {
    const [counter,setCounter] = useState(initialvalue);

    function counterApp(){
        setCounter(counter+1)
    }

    useEffect(()=>{
        console.log(componentName+"is Clicked"+ counter +"times")
    },[counter,componentName])

  return counterApp;
}

export default useCustomHook