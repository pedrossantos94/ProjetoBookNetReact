function Cadastrocliente() {
  return (
    <div className="max-w-[70%] mx-auto space-y-8 font-sans py-10 animate-fade-in">
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Cadastro de Novo Cliente
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Preencha as informações abaixo para registrar o leitor no sistema
          Book.net.
        </p>
      </div>

      <form
        className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
        onSubmit={() => {
          alert("Cliente cadastrado com sucesso! (Simulação)");
          return false;
        }}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-indigo-700 uppercase tracking-wider mb-4">
              Informações Pessoais
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label for="nome" className="text-sm font-medium text-gray-700">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  minlength="3"
                  placeholder="Ex: Maria Silva Oliveira"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
                <span className="text-[11px] text-gray-400">
                  Mínimo de 3 caracteres.
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label for="cpf" className="text-sm font-medium text-gray-700">
                  CPF *
                </label>
                <input
                  type="text"
                  id="cpf"
                  name="cpf"
                  required
                  pattern="(\d{3}\.\d{3}\.\d{3}-\d{2})|(\d{11})"
                  placeholder="000.000.000-00"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
                <span className="text-[11px] text-gray-400">
                  Apenas números ou formato com pontos.
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="data_nascimento"
                  className="text-sm font-medium text-gray-700"
                >
                  Data de Nascimento *
                </label>
                <input
                  type="date"
                  id="data_nascimento"
                  name="data_nascimento"
                  required
                  max="2026-06-30"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h3 className="text-sm font-semibold text-indigo-700 uppercase tracking-wider mb-4">
              Contato & Endereço
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  for="email"
                  className="text-sm font-medium text-gray-700"
                >
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="exemplo@email.com"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  for="telefone"
                  className="text-sm font-medium text-gray-700"
                >
                  Telefone Principal
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  placeholder="(00) 00000-0000"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label
                  for="endereco"
                  className="text-sm font-medium text-gray-700"
                >
                  Endereço Completo
                </label>
                <input
                  type="text"
                  id="endereco"
                  name="endereco"
                  placeholder="Rua, Número, Bairro, Cidade - Estado"
                  className="w-full text-sm px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                />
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
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            Salvar Cadastro
          </button>
        </div>
      </form>
    </div>
  );
}

export default Cadastrocliente;
