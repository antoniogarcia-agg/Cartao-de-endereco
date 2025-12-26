import { useState } from "react";
import Inputs from "./components/Inputs";
import Outputs from "./components/Outputs";
import { v4 } from "uuid";

function App() {
  const [cep, setCep] = useState("");
  const [num, setNum] = useState("");
  const [comp, setComp] = useState("");
  const [ender, setEnder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmitClick() {
    setEnder(null);
    setError("");

    const cepDigits = cep.replace(/\D/g, "");
    if (cepDigits.length !== 8) {
      setError("CEP inválido. Digite 8 números.");
      return;
    }
    if (!num.trim()) {
      setError("Número é obrigatório.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`https://viacep.com.br/ws/${cepDigits}/json/`);
      if (!res.ok) throw new Error("Falha ao consultar o ViaCEP.");

      const data = await res.json();
      if (data.erro) {
        setError("CEP não encontrado.");
        setEnder(null);
        return;
      }

      const novoEnder = {
        id: v4(),
        cep: `${cepDigits.slice(0, 5)}-${cepDigits.slice(5)}`,
        logradouro: data.logradouro || "",
        bairro: data.bairro || "",
        localidade: data.localidade || "",
        uf: data.uf || "",
        numero: num.trim(),
        complemento: comp.trim(),
      };

      setEnder(novoEnder);
    } catch (err) {
      setError(err?.message ?? "Erro ao consultar o ViaCEP.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full min-h-screen flex justify-center bg-amber-100 p-7">
      <div className="w-[700px] space-y-4">
        <h1 className="mb-8 text-center font-bold text-6xl text-amber-950">
          Cartão de Endereço
        </h1>
        <Inputs
          cep={cep}
          setCep={setCep}
          num={num}
          setNum={setNum}
          comp={comp}
          setComp={setComp}
          onSubmitClick={onSubmitClick}
          loading={loading}
          error={error}
        />
        <Outputs ender={ender} />
      </div>
    </div>
  );
}

export default App;
