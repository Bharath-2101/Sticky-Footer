import React from "react";
import Content from "./Sections/Content";
import Footer from "./Sections/Footer";

const App = () => {
  return (
    <div style={{ minHeight: "100dvh", width: "100dvw" }}>
      <Content />
      <Footer />
    </div>
  );
};

export default App;
