// import CounterButton from "./components/CounterButton"

import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <div className="mr-4">You have clicked the button {count} times.</div>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300 hover:cursor-pointer"
          onClick={() => setCount(count + 1)}
        >
          Click Me!
        </button>
      </div>
    </>
  );
}

export default App;
