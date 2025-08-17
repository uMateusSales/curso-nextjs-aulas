import Acesso from "@/components/acesso";
import Width from "@/components/width";
import fs from "fs/promises";

export default async function HomePage() {
  const dataAtual = new Date();

  const dia = String(dataAtual.getDate()).padStart(2, "0");
  const mes = String(dataAtual.getMonth() + 1).padStart(2, "0");
  const ano = dataAtual.getFullYear();
  const horas = String(dataAtual.getHours()).padStart(2, "0");
  const minutos = String(dataAtual.getMinutes()).padStart(2, "0");
  const segundos = String(dataAtual.getSeconds()).padStart(2, "0");

  const dataFormatada = `Acessado no dia ${dia} do ${mes} de ${ano} as ${horas} horas e ${minutos} minutos `;

  await fs.writeFile("acesso.txt", `${dataFormatada}`, "utf8");

  return (
    <main>
      <h1>Home</h1>
      <Acesso />
      <Width />
    </main>
  );
}
