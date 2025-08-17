"use client";

import React from "react";

function Width() {
  const [width, setWidth] = React.useState(0);
  const [ativo, setAtivo] = React.useState(true);

  React.useEffect(() => {
    const handleResize = () => {
      setWidth(document.documentElement.clientWidth);
    };

    handleResize();

    return () => {
      window.addEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      {" "}
      <h2 style={{ color: ativo ? "#680" : "#b00" }}>
        {" "}
        Largura da tela: {width}{" "}
      </h2>
      <button onClick={() => setAtivo((b) => !b)}>Teste cor</button>
    </div>
  );
}

export default Width;
