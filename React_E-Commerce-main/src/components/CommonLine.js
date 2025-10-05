import React from "react";

const CommonLine = ({ icon = "★" }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", margin: "40px 0" }}>
      <div style={{
        flex: 1,
        height: "3px",
        borderRadius: "10px",
        background: "linear-gradient(90deg, #8e2bc4, #c08fda)",
        animation: "lineSlide 1.2s ease forwards"
      }}></div>
      {icon && (
        <span style={{
          fontSize: "1.8rem",
          color: "#8e2bc4",
          animation: "floatIcon 2s ease-in-out infinite"
        }}>
          {icon}
        </span>
      )}
      <div style={{
        flex: 1,
        height: "3px",
        borderRadius: "10px",
        background: "linear-gradient(90deg, #8e2bc4, #c08fda)",
        animation: "lineSlide 1.2s ease forwards"
      }}></div>

      <style>{`
        @keyframes lineSlide {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }

        @keyframes floatIcon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
};

export default CommonLine;
