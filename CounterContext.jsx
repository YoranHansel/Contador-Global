import React, { createContext, useContext, useState } from "react";

const CounterContext = createContext();

export const CounterProvider = ({ children }) => {
  const [counter, setCounter] = useState(0); 

  const ChangeCounter = (newCounter) => {
    setCounter(newCounter);
  };

  return (
    <CounterContext.Provider value={{ counter, ChangeCounter }}>
      {children}
    </CounterContext.Provider>
  );
};

export const useCounterContext = () => useContext(CounterContext);