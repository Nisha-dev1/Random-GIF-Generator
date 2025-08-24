import React from 'react';
import './App.css';
import Random from './Components/Random';
import Tag from './Components/Tag';

function App() {
  return (
    <div className="bg-dotted min-h-screen w-full flex flex-col items-center">
      <h1 className="bg-white rounded-lg w-11/12 text-center mt-[10px] px-10 py-2 text-4xl font-semibold">
        RANDOM GIFs
      </h1>
      
      <div className="flex flex-col w-full items-center gap-4 pb-10">
        <Random />
        <Tag /> 
      </div>
    </div>
  );
}


export default App;
