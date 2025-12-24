"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Meter() {
  const router = useRouter();
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState("loading"); 
  // loading → overload

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += 1;
      setPercent(value);

      if (value === 100) {
        setPhase("overload");

        // 📳 VIBRATION (mobile only)
        if (navigator.vibrate) {
          navigator.vibrate([200, 100, 200, 100, 300]);
        }

        clearInterval(interval);

        // dramatic pause
        setTimeout(() => {
          setPercent(120);

          setTimeout(() => {
            router.push("/finger");
          }, 1500);
        }, 1200);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [router]);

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
        padding: "20px",
        textAlign: "center",
      }}
    >
      {phase === "loading" && (
        <h1 style={{ opacity: 0.8 }}>
          Measuring cuteness… 💗
        </h1>
      )}

      {phase === "overload" && (
        <h1
          style={{
            fontSize: "2.3rem",
            color: "hotpink",
            animation: "pulse 0.7s infinite",
          }}
        >
          💥 CUTENESS OVERLOAD 💥
        </h1>
      )}

      <div
        style={{
          width: "85%",
          height: "26px",
          borderRadius: "20px",
          border: "2px solid hotpink",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${percent}%`,
            background:
              "linear-gradient(90deg, #ff4d6d, #ff006e, #ff9a9e)",
            transition: "width 0.04s linear",
          }}
        />
      </div>

      <h2
        style={{
          fontSize: "1.6rem",
          color: percent >= 100 ? "hotpink" : "white",
        }}
      >
        {percent}%
      </h2>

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
