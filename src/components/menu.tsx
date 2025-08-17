import React from "react";
import Link from "next/link";
function Menu() {
  return (
    <ul className="menu">
      <li>
        <Link href={"/"}>Home</Link>
      </li>
      <p className="linkSeparator">|</p>
      <li>
        <Link href={"/sobre"}>Sobre</Link>
      </li>
      <p className="linkSeparator">|</p>

      <li>
        <Link href={"/imc"}>Calculo IMC</Link>
      </li>
      <p className="linkSeparator">|</p>
      <li>
        <Link href={"/produtos"}>Produtos</Link>
      </li>
      <p className="linkSeparator">|</p>

      <li>
        <Link href={"/contato"}>Contato</Link>
      </li>
    </ul>
  );
}

export default Menu;
