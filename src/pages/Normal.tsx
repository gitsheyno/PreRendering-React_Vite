import { useEffect, useState } from "react";

export default function Dashboard() {
  const [message, setMessage] = useState("Loading client data...");

  useEffect(() => {
    setMessage("This dashboard runs normally on the client.");
  }, []);

  return (
    <main>
      <h1>Dashboard</h1>
      <p>{message}</p>
    </main>
  );
}
