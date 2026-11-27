import React from 'react'
import { useState } from 'react';
export const Counter = () => {
    const [count, setCount] = useState(-100000000000000);

    const handleIncrement = (i) => {
        setCount(count + 1000);
        console.log(i);
    };
    const handleDecrement = (i) => {
        setCount(count - 1);
        console.log(i);
    };
  return (
    <div>
        <button onClick={(i) => handleIncrement(i)}>+</button>
        <span>{count}</span>
        <button onClick={(i) => handleDecrement(i)}>-</button>
    </div>
  )
}
