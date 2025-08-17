import React from "react";
import fs from "fs/promises";
const Acesso = async () => {
  const arquivo = await fs.readFile("acesso.txt", "utf8");

  return <div>{arquivo}</div>;
};

export default Acesso;
