function Consultaacervo() {
  return (
    <div className="max-w-[70%] mx-auto space-y-8 font-sans py-10 animate-fade-in">
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Consulta ao Acervo
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Pesquise por títulos de livros disponíveis no sistema Book.net e
          gerencie o estoque.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 sm:p-6">
        <form
          className="flex flex-col sm:flex-row gap-4"
          onSubmit={() => {
            alert("Busca realizada! (Simulação)");
            return false;
          }}
        >
          <div className="grow relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 1 5.196 5.196a7.5 7.5 0 0 1 10.637 10.637Z"
                />
              </svg>
            </div>
            <input
              type="text"
              id="busca_livro"
              name="busca_livro"
              placeholder="Digite o nome do livro, autor ou palavra-chave..."
              className="w-full text-sm pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-700 text-white text-sm font-medium shadow-sm hover:bg-indigo-800 transition-colors flex items-center justify-center gap-2 shrink-0"
          >
            Buscar Obra
          </button>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden mb-45">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
          <h3 className="text-sm font-bold text-gray-900">
            Resultados Encontrados (Exemplo)
          </h3>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-semibold">
            3 títulos
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-3">Livro / Autor</th>
                <th className="px-6 py-3">ISBN</th>
                <th className="px-6 py-3">Assunto</th>
                <th className="px-6 py-3 text-center">Estoque</th>
                <th className="px-6 py-3 text-right">Aluguel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
              <tr className="hover:bg-gray-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">Clean Code</div>
                  <div className="text-xs text-gray-400">Robert C. Martin</div>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-gray-500">
                  978-85-333-0227-3
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-md text-xs font-medium">
                    Desenvolvimento
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-medium">12</td>
                <td className="px-6 py-4 text-right font-medium text-gray-900">
                  R$ 15,00
                </td>
              </tr>

              <tr className="hover:bg-gray-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">
                    Introdução ao SQL
                  </div>
                  <div className="text-xs text-gray-400">Thomas Nield</div>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-gray-500">
                  978-85-212-0742-9
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium">
                    Banco de Dados
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-medium">5</td>
                <td className="px-6 py-4 text-right font-medium text-gray-900">
                  R$ 12,50
                </td>
              </tr>

              <tr className="hover:bg-gray-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">
                    Redes de Computadores
                  </div>
                  <div className="text-xs text-gray-400">
                    Andrew S. Tanenbaum
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-gray-500">
                  978-85-430-0569-0
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium">
                    Redes
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-medium text-amber-600">
                  0
                </td>
                <td className="px-6 py-4 text-right font-medium text-gray-900">
                  R$ 18,00
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Consultaacervo;
