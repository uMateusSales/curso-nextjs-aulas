interface Produto {
  nome: string;
  id: number;
}

export default async function Produtos() {
  const response = await fetch("https://api.origamid.online/produtos");
  const data: Produto[] = await response.json();

  return (
    <ul>
      {data.map((i) => (
        <li key={i.id}>{i.nome}</li>
      ))}
    </ul>
  );
}
