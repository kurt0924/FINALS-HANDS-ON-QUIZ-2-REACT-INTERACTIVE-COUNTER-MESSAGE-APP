import React, { useState } from "react";

function App() {
  // State for counter
  const [count, setCount] = useState(0);

  // State for input message
  const [message, setMessage] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Simple Counter App</h1>

      {/* Counter Display */}
      <h2>Count: {count}</h2>

      {/* Buttons */}
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {/* Conditional Rendering */}
      {count >= 5 && <h3 style={{ color: "green" }}>Goal Reached!</h3>}

      <hr />

      {/* Input Field */}
      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {/* Live Display */}
      <p>Your Message: {message}</p>
    </div>
  );
}

export default App;