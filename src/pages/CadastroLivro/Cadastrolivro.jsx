function Cadastrolivro() {
  return (
    <div className="max-w-[70%] mx-auto space-y-8 font-sans py-10 animate-fade-in">
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Cadastro de Novo Livro
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Preencha as informações abaixo para adicionar a obra ao acervo do
          Book.net.
        </p>
      </div>

      <form
        className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
        onSubmit={() => {
          alert("Livro cadastrado com sucesso! (Simulação)");
          return false;
        }}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-indigo-700 uppercase tracking-wider mb-4">
              Identificação da Obra
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="flex flex-col gap-1.5">
                <label for="isbn" className="text-sm font-medium text-gray-700">
                  ISBN *
                </label>
                <input
                  type="text"
                  id="isbn"
                  name="isbn"
                  required
                  placeholder="Ex: 978-85-333-0227-3"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label
                  for="nome_livro"
                  className="text-sm font-medium text-gray-700"
                >
                  Nome do Livro *
                </label>
                <input
                  type="text"
                  id="nome_livro"
                  name="nome_livro"
                  required
                  placeholder="Ex: Clean Code"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="autor"
                  className="text-sm font-medium text-gray-700"
                >
                  Autor *
                </label>
                <input
                  type="text"
                  id="autor"
                  name="autor"
                  required
                  placeholder="Ex: Robert C. Martin"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="editora"
                  className="text-sm font-medium text-gray-700"
                >
                  Editora *
                </label>
                <input
                  type="text"
                  id="editora"
                  name="editora"
                  required
                  placeholder="Ex: Alta Books"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="ano_publicacao"
                  className="text-sm font-medium text-gray-700"
                >
                  Ano de Publicação *
                </label>
                <input
                  type="number"
                  id="ano_publicacao"
                  name="ano_publicacao"
                  required
                  min="1000"
                  max="2026"
                  placeholder="Ex: 2009"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-sm font-semibold text-indigo-700 uppercase tracking-wider mb-4">
              classNameificação & Origem
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label
                  for="assunto"
                  className="text-sm font-medium text-gray-700"
                >
                  Assunto *
                </label>
                <div className="relative">
                  <select
                    id="assunto"
                    name="assunto"
                    required
                    className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled selected>
                      Selecione um assunto...
                    </option>
                    <option value="desenvolvimento">Desenvolvimento</option>
                    <option value="redes">Redes</option>
                    <option value="banco_dados">Banco de Dados</option>
                    <option value="sistemas_operacionais">
                      Sistemas Operacionais
                    </option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                    <svg
                      className="fill-current h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-gray-700">
                  Origem *
                </span>
                <div className="flex items-center gap-6 h-full pt-1.5">
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="origem"
                      value="nacional"
                      required
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 focus:ring-offset-0"
                    />
                    Nacional
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="origem"
                      value="importado"
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 focus:ring-offset-0"
                    />
                    Importado
                  </label>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-sm font-semibold text-indigo-700 uppercase tracking-wider mb-4">
              Estoque & Precificação
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  for="quantidade_estoque"
                  className="text-sm font-medium text-gray-700"
                >
                  Qtd. em Estoque *
                </label>
                <input
                  type="number"
                  id="quantidade_estoque"
                  name="quantidade_estoque"
                  required
                  min="0"
                  placeholder="0"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="preco_venda"
                  className="text-sm font-medium text-gray-700"
                >
                  Preço de Venda *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-gray-400">
                    R$
                  </span>
                  <input
                    type="number"
                    id="preco_venda"
                    name="preco_venda"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    className="w-full text-sm pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="preco_aluguel"
                  className="text-sm font-medium text-gray-700"
                >
                  Preço de Aluguel *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-gray-400">
                    R$
                  </span>
                  <input
                    type="number"
                    id="preco_aluguel"
                    name="preco_aluguel"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    className="w-full text-sm pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="preco_renovacao"
                  className="text-sm font-medium text-gray-700"
                >
                  Preço de Renovação *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-gray-400">
                    R$
                  </span>
                  <input
                    type="number"
                    id="preco_renovacao"
                    name="preco_renovacao"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    className="w-full text-sm pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row justify-end gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-700 text-white text-sm font-medium shadow-sm hover:bg-indigo-800 transition-colors flex items-center justify-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
              />
            </svg>
            Salvar Obra
          </button>
        </div>
      </form>
    </div>
  );
}

export default Cadastrolivro;
