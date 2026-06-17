export default function ManageSection() {
  return (
    <section style={{ marginTop: "-80px" }}>
      <div
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #001a5e 0%, #00194d 60%, #001233 100%)" }}
      >
        <div className="flex flex-col md:flex-row items-center max-w-[1280px] mx-auto px-12 py-16 gap-8">
          <div className="flex flex-col gap-6 max-w-sm z-10">
            <h2 className="text-white text-3xl font-bold leading-tight m-0">
              Gerencie suas assinaturas de maneira inteligente
            </h2>
            <span className="text-white/75 text-sm leading-relaxed">
              Acompanhe seu consumo de streamings, filmes e séries em um só lugar. Mais controle para você aproveitar melhor seu tempo e seu dinheiro.
            </span>
            <div>
              <button
                className="px-6 py-3 rounded-full text-sm font-semibold cursor-pointer border-none text-white"
                style={{ backgroundColor: "#002fa7" }}
              >
                Ir para Minha Carteira
              </button>
            </div>
          </div>
          <div className="flex-1 relative flex items-center justify-end min-h-[300px] w-full">
            <div
              className="relative w-full max-w-[480px] ml-auto"
              style={{ height: 320 }}
            >
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ background: "rgba(0,47,167,0.2)", backdropFilter: "blur(20px)" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col gap-3 p-6 w-full">
                  {["Disney+ Premium", "HBO Max", "Paramount+", "Deezer"].map((s, i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                      <span className="text-white text-sm font-medium">{s}</span>
                      <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: "rgba(77,159,255,0.2)", color: "#4d9fff" }}>
                        Ativo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
