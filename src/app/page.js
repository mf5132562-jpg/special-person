"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [pass, setPass] = useState("");
  const router = useRouter();

  const check = () => {
    if (pass === "love") {
      router.push("/meter");
    } else {
      alert("Wrong password 😜");
    }
  };

  return (
    <div className="fade">
      <h1>Enter the secret password 💖</h1>
      <input type="password" onChange={(e) => setPass(e.target.value)} />
      <br /><br />
      <button onClick={check}>Unlock 💝</button>
    </div>
  );
}
