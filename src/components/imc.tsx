"use client";

import React from "react";

// Tipagem para o componente
const IMCcalculator: React.FC = () => {
  const [peso, setPeso] = React.useState<string>("");
  const [altura, setAltura] = React.useState<string>("");
  const [imc, setImc] = React.useState<number | null>(null);
  const [mensagem, setMensagem] = React.useState<string>("");
  const [alturaErro, setAlturaErro] = React.useState<string>("");

  const handleAlturaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value;
    setAltura(valor);

    // Expressão regular para validar o formato "dígitos,dígitos"
    const regex = /^\d+,\d+$/;

    if (valor.length > 0 && !regex.test(valor)) {
      setAlturaErro("Por favor, use vírgula para os decimais. Ex: 1,75.");
    } else {
      setAlturaErro("");
    }
  };

  const calcularImc = () => {
    // 1. Validação inicial: campos vazios e erro da altura
    if (!peso || !altura) {
      setMensagem("Preencha todos os campos.");
      setImc(null);
      return;
    }

    if (alturaErro) {
      setMensagem("Corrija a altura antes de calcular.");
      setImc(null);
      return;
    }

    const alturaComPonto = altura.replace(",", ".");

    const pesoFloat = parseFloat(peso);
    const alturaFloat = parseFloat(alturaComPonto);

    if (
      isNaN(pesoFloat) ||
      isNaN(alturaFloat) ||
      pesoFloat <= 0 ||
      alturaFloat <= 0
    ) {
      setMensagem("Insira valores numéricos válidos e maiores que zero.");
      setImc(null);
      return;
    }

    const resultadoImc = pesoFloat / (alturaFloat * alturaFloat);
    setImc(resultadoImc);

    if (resultadoImc < 18.5) {
      setMensagem("Abaixo do peso ideal.");
    } else if (resultadoImc >= 18.5 && resultadoImc <= 24.9) {
      setMensagem("Peso normal.");
    } else if (resultadoImc >= 25 && resultadoImc <= 29.9) {
      setMensagem("Sobrepeso.");
    } else {
      setMensagem("Obesidade.");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "400px",
        margin: "auto",
        border: "1px solid #fff",
        borderRadius: "8px",
        boxShadow: "2px 2px 2px 2px",
        backgroundColor: "gray",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Calculo de IMC</h2>
      <div style={{ marginBottom: "15px" }}>
        <label htmlFor="peso" style={{ display: "block", marginBottom: "5px" }}>
          Peso (kg):
        </label>
        <input
          id="peso"
          type="text"
          inputMode="decimal"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
        />
      </div>
      <div style={{ marginBottom: "15px" }}>
        <label
          htmlFor="altura"
          style={{ display: "block", marginBottom: "5px" }}
        >
          Altura (Metros):
        </label>
        <input
          id="altura"
          type="text"
          inputMode="decimal"
          value={altura}
          onChange={handleAlturaChange}
          style={{ width: "100%", padding: "8px", boxSizing: "border-box" }}
        />
        {alturaErro && (
          <p style={{ color: "red", fontSize: "12px", marginTop: "5px" }}>
            {alturaErro}
          </p>
        )}
      </div>
      <button
        onClick={calcularImc}
        disabled={!peso || !altura || !!alturaErro}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Calcular
      </button>

      {imc !== null && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <h3>Seu IMC: {imc.toFixed(2)}</h3>
          <p>{mensagem}</p>
        </div>
      )}

      {imc === null && mensagem && (
        <div style={{ marginTop: "20px", textAlign: "center", color: "red" }}>
          <p>{mensagem}</p>
        </div>
      )}
    </div>
  );
};

export default IMCcalculator;
