
function Dashboard() {
 return (
  <div className="max-w-[70%] mx-auto space-y-8 font-sans py-8">
      
      {/* Cabeçalho do Dashboard */}
      <div className="flex flex-col items-center text-center gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Visão Geral do Sistema</h1>
        </div>
      </div>

      {/* Grid de Cards de Métricas (Máximo 3 colunas) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        
        {/* Card 1: Livros no Acervo */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
          <div className="p-3 rounded-lg text-indigo-600 bg-indigo-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-gray-500 tracking-tight block mb-1">Livros no Acervo</span>
          <span className="text-3xl font-bold tracking-tight block text-gray-900">12,480</span>
          <span className="text-xs font-medium block mt-1 text-gray-400">+142 este mês</span>
        </div>

        {/* Card 2: Aluguéis de Livros */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
          <div className="p-3 rounded-lg text-blue-600 bg-blue-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875V16.5m-1.5-1.5h1.5m-1.5 1.5H12m0.75-12h.008v.008h-.008V4.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 10.5h6M9 13.5h6" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-gray-500 tracking-tight block mb-1">Aluguéis de Livros</span>
          <span className="text-3xl font-bold tracking-tight block text-gray-900">1,842</span>
          <span className="text-xs font-medium block mt-1 text-gray-400">84 ativos hoje</span>
        </div>

        {/* Card 3: Vendas (Mês) */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
          <div className="p-3 rounded-lg text-emerald-600 bg-emerald-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-gray-500 tracking-tight block mb-1">Vendas (Mês)</span>
          <span className="text-3xl font-bold tracking-tight block text-gray-900">R$ 15.340,00</span>
          <span className="text-xs font-medium block mt-1 text-gray-400">+8.2% vs mês anterior</span>
        </div>

        {/* Card 4: Clientes Cadastrados */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
          <div className="p-3 rounded-lg text-purple-600 bg-purple-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-2.533-3.076c-2.208-.8-4.596-.214-5.54 1.354m0 2.302V20a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 8 20v-.872m5.002-4.223c.632-.16 1.295-.24 1.978-.24.604 0 1.186.064 1.748.188m-6.496-3.61a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM4.499 21.142A8.962 8.962 0 0 1 12 18c2.98 0 5.682 1.457 7.34 3.702m-14.68 0A8.967 8.967 0 0 1 12 18c2.581 0 4.95 1.082 6.658 2.825m-13.316-.325A8.969 8.969 0 0 1 12 18c1.802 0 3.486.531 4.914 1.446m-9.828 0A8.971 8.971 0 0 1 12 18c1.134 0 2.213.21 3.204.592m-6.408 0A8.964 8.964 0 0 1 12 18a8.964 8.964 0 0 1 3.204.592m0 0c.13.042.257.088.382.138m-3.968-.325A8.97 8.97 0 0 1 12 18c.55 0 1.082.049 1.597.144m-3.194 0A8.97 8.97 0 0 1 12 18c.205 0 .406.01.605.028m-1.21 0A8.972 8.972 0 0 1 12 18a8.956 8.956 0 0 1 .605.028M12 14.25a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-gray-500 tracking-tight block mb-1">Clientes Cadastrados</span>
          <span className="text-3xl font-bold tracking-tight block text-gray-900">3,204</span>
          <span className="text-xs font-medium block mt-1 text-gray-400">48 novos esta semana</span>
        </div>

        {/* Card 5: Devoluções Atrasadas */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200">
          <div className="p-3 rounded-lg text-amber-600 bg-amber-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-gray-500 tracking-tight block mb-1">Devoluções Atrasadas</span>
          <span className="text-3xl font-bold tracking-tight block text-amber-700">27</span>
          <span className="text-xs font-semibold block mt-1 text-amber-600">Requer atenção imediata</span>
        </div>

      </div>

      {/* SEÇÃO INFERIOR COMPLEMENTAR */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-55">
      </div>
    </div>
 )
}

export default Dashboard