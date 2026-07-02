function Home() {
  return (
    <div className="max-w-[70%] mx-auto space-y-12 font-sans py-10 animate-fade-in mb-80 mt-50">
      <section className="text-center space-y-4 py-6 bg-linear-to-b from-indigo-50/50 to-transparent rounded-3xl p-8 border border-indigo-100/40">
        <h1 className="text-4xl font-extrabold text-gray-950 tracking-tight sm:text-5xl">
          Gerencie o acervo da <span className="text-indigo-700">Book.Store</span>{" "}
          com facilidade
        </h1>
        <p className="max-w-2xl mx-auto text-base text-gray-600 leading-relaxed">
          Bem-vindo ao centro operacional do seu ecossistema literário. Cadastre
          clientes, atualize o catálogo de livros, gerencie aluguéis e analise
          dados em tempo real em uma interface integrada.
        </p>
      </section>
    </div>
  );
}

export default Home;
