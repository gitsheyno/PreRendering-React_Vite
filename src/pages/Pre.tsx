import { useState } from "react";

export default function About() {
  const [coutner, setCounter] = useState(0);

  return (
    <main>
      <h1>About page</h1>
      <p>This page is also prerendered.</p>
      <button onClick={() => setCounter((e) => e + 1)}>+</button>
      <button onClick={() => setCounter((e) => e - 1)}>-</button>
      {coutner}
    </main>
  );
}
