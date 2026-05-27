import { useState } from 'react';
import './App.css';

export default function App() {

  const produtos = [
    { id: 1, nome: "Teclado", preco: 15000, disponivel: true },
    { id: 2, nome: "Mouse", preco: 8000, disponivel: false },
    { id: 3, nome: "Monitor", preco: 70000, disponivel: true },
  ];

  function mostrarDisponiveis() {
    const disponiveis = produtos.filter((produto) => produto.disponivel);

    alert(
      "Produtos disponíveis:\n" +
        disponiveis
          .map((produto) => `${produto.nome} - ${produto.preco} Kz`)
          .join("\n")
    );
  }

  function calcularTotal() {
    let total = 0;

    for (let i = 0; i < produtos.length; i++) {
      // Operador lógico (Requisito: operador lógico &&)
      if (produtos[i].disponivel && produtos[i].preco > 0) {
        total += produtos[i].preco;
      }
    }

    alert(`Total dos produtos disponíveis: ${total} Kz`);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Loja React
        </h1>

        {/* Listagem dos produtos usando .map */}
        <div className="space-y-4">
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="border rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold text-lg">{produto.nome}</h2>
                <p className="text-gray-600">{produto.preco} Kz</p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-white text-sm font-medium ${
                  produto.disponivel ? "bg-green-500" : "bg-red-500"
                }`}
              >
                {produto.disponivel ? "Disponível" : "Indisponível"}
              </span>
            </div>
          ))}
        </div>

        {/* Botões que chamam as funções */}
        <div className="flex gap-4 mt-6 justify-center">
          <button
            onClick={mostrarDisponiveis}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Mostrar Disponíveis
          </button>

          <button
            onClick={calcularTotal}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Calcular Total
          </button>
        </div>
      </div>
    </div>
  );
}