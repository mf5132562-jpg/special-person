"use client";

import { useRouter } from "next/navigation";

export default function Finger() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "black",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
      }}
    >
      <h1 style={{ fontSize: "32px" }}>
        Place your finger here 🫶
      </h1>

      <div
        onClick={() => router.push("/love")}
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "hotpink",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "50px",
          cursor: "pointer",
          animation: "pulse 1.5s infinite",
        }}
      >
        ☝️
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(255, 105, 180, 0.7);
          }
          70% {
            transform: scale(1.1);
            box-shadow: 0 0 0 30px rgba(255, 105, 180, 0);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(255, 105, 180, 0);
          }
        }
      `}</style>
    </div>
  );
}
