"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Finger() {
  const router = useRouter();
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);

    // Optional: small animation delay
    setTimeout(() => {
      router.push("/love");
    }, 800); // 0.8s delay
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle, #0b0014, #000)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        textAlign: "center",
        cursor: "pointer",
      }}
      onClick={handleClick}
    >
      {!clicked && <h1 style={{ fontSize: "1.8rem" }}>Place your finger here ✨</h1>}

      <div
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          backgroundColor: clicked ? "hotpink" : "#ff6ec7",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "2rem",
          animation: clicked ? "none" : "pulse 1s infinite",
        }}
      >
        ✋
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
