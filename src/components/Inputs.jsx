function Inputs({
  cep,
  setCep,
  num,
  setNum,
  comp,
  setComp,
  onSubmitClick,
  loading,
  error,
}) {
  function handleCepChange(e) {
    let value = e.target.value.replace(/\D/g, ""); // só números
    if (value.length > 8) value = value.slice(0, 8);
    if (value.length > 5) {
      value = value.replace(/^(\d{5})(\d)/, "$1-$2");
    }
    setCep(value);
  }
  return (
    <div className="w-full bg-amber-950 rounded-3xl shadow">
      <div className="space-y-1 pt-2 pb-3 pl-2 pr-2 relative">
        <h2 className="mb-5 font-bold text-4xl text-stone-300 text-center">
          Insira os dados do endereço
        </h2>

        <input
          type="text"
          inputMode="numeric"
          placeholder="CEP (00000-000)"
          value={cep}
          onChange={handleCepChange}
          className="w-full rounded-xl px-4 py-3 text-2xl bg-amber-100 text-amber-950 placeholder-stone-400 focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="text"
          inputMode="numeric"
          placeholder="Número"
          value={num}
          onChange={(e) => setNum(e.target.value.replace(/\D/g, ""))}
          className="w-full rounded-xl px-4 py-3 text-2xl bg-amber-100 text-amber-950 placeholder-stone-400 focus:ring-2 focus:ring-amber-400"
        />

        <input
          type="text"
          placeholder="Complemento (opcional)"
          value={comp}
          onChange={(e) => setComp(e.target.value)}
          className="w-full rounded-xl px-4 py-3 text-2xl bg-amber-100 text-amber-950 placeholder-stone-400 focus:ring-2 focus:ring-amber-400"
        />

        <button
          type="button"
          onClick={onSubmitClick}
          disabled={loading}
          className="hover:bg-slate-700 hover:text-slate-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer w-full text-2xl text-center bg-slate-800 text-slate-300 p-2 rounded-2xl"
        >
          {loading ? "Buscando..." : "Gerar cartão de endereço..."}
        </button>

        {error && (
          <p className="text-center text-red-200 text-lg mt-2">{error}</p>
        )}
      </div>
    </div>
  );
}

export default Inputs;
