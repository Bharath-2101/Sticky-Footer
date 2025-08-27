import React from "react";
import Styles from "../Styles/Footer.module.scss";

const Footer = () => {
  return (
    <div
      style={{
        position: "relative",
        clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
        background: "#649dffff",
        height: "100dvh",
        width: "100dvw",
      }}
    >
      <div
        style={{
          position: "fixed",
          bottom: 0,
          width: "100%",
          height: "100dvh",
        }}
      >
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            justifyContent: "space-around",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: "Space Grotesk",
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            {["Instagram", "Linkedin", "Github"].map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
          <div style={{ fontSize: 96 }}>STICKY FOOTER</div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
