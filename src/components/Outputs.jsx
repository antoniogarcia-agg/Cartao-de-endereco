function Outputs({ ender }) {
  if (!ender) return null;

  const { cep, logradouro, bairro, localidade, uf, numero, complemento } =
    ender;

  return (
    <div className="w-full bg-amber-50 rounded-3xl shadow p-6 text-amber-950">
      <h2 className="text-3xl font-bold mb-4 text-center">
        Cartão de Endereço
      </h2>

      <div className="space-y-2 text-xl">
        <div>
          <span className="font-semibold">Endereço:</span> {logradouro},{" "}
          {numero}
        </div>

        {complemento && (
          <div>
            <span className="font-semibold">Complemento:</span> {complemento}
          </div>
        )}

        <div>
          <span className="font-semibold">Bairro:</span> {bairro}
        </div>

        <div>
          <span className="font-semibold">Cidade:</span> {localidade} / {uf}
        </div>

        <div>
          <span className="font-semibold">CEP:</span> {cep}
        </div>
      </div>
    </div>
  );
}

export default Outputs;
