import { useEffect, useState, useRef } from "react";
import type { Modelo } from "../types/modelo";
import type { Marca } from "../types/marca";
import { getModelos, addModelo, deleteModelo, updateModelo } from "../api/modelos";
import { getMarcas } from "../api/marcas";

export default function ModelosPage() {
  const [modelos, setModelos] = useState<Modelo[]>([]);
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [nome, setNome] = useState("");
  const [numeroPortas, setNumeroPortas] = useState<number | null>(null);
  const [airBag, setAirBag] = useState<boolean | null>(null);
  const [abs, setAbs] = useState<boolean | null>(null);
  const [marca_id, setMarcaId] = useState<number | null>(null);
  const [imagem, setImagem] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [loadingInicial, setLoadingInicial] = useState(true);
  const [erroEdicao, setErroEdicao] = useState("");

  const [editNome, setEditNome] = useState("");
  const [editMarcaId, setEditMarcaId] = useState<number | null>(null);
  const [editPortas, setEditPortas] = useState<number | null>(null);
  const [editAirBag, setEditAirBag] = useState<boolean | null>(null);
  const [editAbs, setEditAbs] = useState<boolean | null>(null);
  const [editImagem, setEditImagem] = useState("");
  
  const [paginaAtual, setPaginaAtual] = useState(1);
  const porPagina = 7;
  const totalPagina = Math.ceil(modelos.length / porPagina);
  const modelosPagina = modelos.slice(
    (paginaAtual - 1) * porPagina,
    paginaAtual * porPagina
  );
  const inputFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [m, mo] = await Promise.all([getMarcas(), getModelos()]);
        setMarcas(m);
        setModelos(mo);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingInicial(false);
      }
    };
    fetchData();
  }, []);

    const handleAdd = async () => {
        if (carregando) return;
        if (!nome.trim() || !marca_id || !numeroPortas || airBag === null || abs === null || !imagem?.trim()) {
            setErro("Todas as opções são obritórias.");
            setTimeout(() => setErro(""), 4000);
            return;
        }
        try {
            setCarregando(true);
            const novo = await addModelo(
                nome,
                Number(numeroPortas), 
                airBag, 
                abs, 
                Number(marca_id),
                imagem
            );
            setModelos([...modelos, novo]);
            setNome("");
            setNumeroPortas(null);
            setAirBag(null);
            setAbs(null);
            setMarcaId(0);
            setImagem("");
            if (inputFileRef.current) inputFileRef.current.value = "";

            setSucesso("Modelo criado com sucesso!");
            setTimeout(() => setSucesso(""), 4000);
        } catch (err) {
            console.error(err);
            setErro("Erro ao adicionar modelo.");
            setTimeout(() => setErro(""), 4000);
        } finally {
            setCarregando(false);
        }
    };

  const handleDelete = async (id: number) => {
    try {
      await deleteModelo(id);
      setModelos(modelos.filter((m) => m.id !== id));
    } catch (err) {
      console.error(err);
      alert("Erro ao deletar modelo");
    }
  };

  const handleEditClick = (m: Modelo) => {
    setEditandoId(m.id);
    setEditNome(m.nome);
    setEditMarcaId(m.marca_id);
    setEditPortas(m.numero_portas);
    setEditAirBag(m.air_bag);
    setEditAbs(m.abs);
    setEditImagem(m.imagem);
  };

  const handleCancelarEdit = () => {
    setEditandoId(null);
  };

  const handleSalvarEdit = async (id: number) => {
    if (!editNome.trim() || !editMarcaId || !editPortas || editAirBag === null || editAbs === null || !editImagem.trim()) {
        setErroEdicao("Todos os campos são obrigatórios.");
        setTimeout(() => setErroEdicao(""), 4000);
        return;
    }
    try {
        const atualizar = await updateModelo(
            id,
            editNome,
            Number(editPortas),
            editAirBag,
            editAbs,
            Number(editMarcaId),
            editImagem
        );
        setModelos(modelos.map((m) => (m.id === id ? atualizar : m)));
        setEditandoId(null);
    } catch (err) {
        console.error(err);
        alert("Erro ao atualizar modelo");
    }
};

  const getMarcaNome = (modelo: Modelo) => {
    const marca = marcas.find((m) => m.id === modelo.marca_id);
    return marca ? marca.nome : "desconhecido";
  };

  const mudarPagina = (novaPagina: number) => {
    if (novaPagina >= 1 && novaPagina <= totalPagina) {
        setPaginaAtual(novaPagina);
    }
  };

  if (loadingInicial) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="flex flex-col items-center">
            <svg
                className="animate-spin h-10 w-10 text-blue-600 mb-3"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                fill="currentColor"
                role="img"
                aria-hidden="true"
            >
                <path d="M136,32V64a8,8,0,0,1-16,0V32a8,8,0,0,1,16,0Zm37.25,58.75a8,8,0,0,0,5.66-2.35l22.63-22.62a8,8,0,0,0-11.32-11.32L167.6,77.09a8,8,0,0,0,5.65,13.66ZM224,120H192a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16Zm-45.09,47.6a8,8,0,0,0-11.31,11.31l22.62,22.63a8,8,0,0,0,11.32-11.32ZM128,184a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V192A8,8,0,0,0,128,184ZM77.09,167.6,54.46,190.22a8,8,0,0,0,11.32,11.32L88.4,178.91A8,8,0,0,0,77.09,167.6ZM72,128a8,8,0,0,0-8-8H32a8,8,0,0,0,0,16H64A8,8,0,0,0,72,128ZM65.78,54.46A8,8,0,0,0,54.46,65.78L77.09,88.4A8,8,0,0,0,88.4,77.09Z"></path>
            </svg>
            <p className="text-gray-700 font-medium">Carregando modelos...</p>
        </div>
    </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 mt-17">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 max-w-3xl mx-auto mt-10">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Cadastrar novo modelo
            </h1>
            <div className="grid grid-cols-3 gap-x-8 gap-y-8 mb-8">
                <div className="flex flex-col col-span-2">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                        Nome do Modelo:
                    </label>
                    <input
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Novo Modelo"
                        className={`border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 ${
                                !nome.trim() && erro ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                            }`
                        }
                    />
                </div>
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                        Nome da Marca:
                    </label>
                    <select
                        value={marca_id ?? ""}
                        onChange={(e) => setMarcaId(e.target.value ? Number(e.target.value) : null)}
                        className={`border rounded-lg px-2 py-2 focus:outline-none focus:ring-2 ${
                            !marca_id && erro ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                            }`
                        }
                    >
                        <option value="">Selecione uma Marca</option>
                        {marcas.map((marca) => (
                        <option key={marca.id} value={marca.id}>
                            {marca.nome}
                        </option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                        Número de Portas:
                    </label>
                    <select
                        value={numeroPortas ?? ""}
                        onChange={(e) => setNumeroPortas(e.target.value ? Number(e.target.value) : null)}
                        className={`border rounded-lg px-2 py-2 focus:outline-none focus:ring-2 ${
                            !numeroPortas && erro ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                            }`
                        }
                    >
                        <option value="">Número de portas</option>
                        <option value="2">2 portas</option>
                        <option value="3">3 portas</option>
                        <option value="4">4 portas</option>
                    </select>
                </div>
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                        AirBag:
                    </label>
                    <select
                        value={airBag === null ? "" : airBag ? "true" : "false"}
                        onChange={(e) => 
                            setAirBag(e.target.value === "" ? null : e.target.value === "true")
                        }
                        className={`border rounded-lg px-2 py-2 focus:outline-none focus:ring-2 ${
                            airBag === null && erro ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                            }`
                        }
                    >
                        <option value="">Air Bags?</option>
                        <option value="true">Sim</option>
                        <option value="false">Não</option>
                    </select>
                </div>
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                        ABS:
                    </label>
                    <select
                        value={abs === null ? "" : abs ? "true" : "false"}
                        onChange={(e) => 
                            setAbs(e.target.value === "" ? null : e.target.value === "true")
                        }
                        className={`border rounded-lg px-2 py-2 focus:outline-none focus:ring-2 ${
                            abs === null && erro ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                            }`
                        }
                    >
                        <option value="">ABS?</option>
                        <option value="true">Sim</option>
                        <option value="false">Não</option>
                    </select>
                </div>
                <div className="flex flex-col col-span-2">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                        Imagem:
                    </label>
                    <input
                        type="file"
                        ref={inputFileRef}
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            if (!file.type.startsWith("image/")) {
                                setErro("Selecione um arquivo de imagem válido (jpg, png, etc).");
                                setTimeout(() => setErro(""), 4000);
                            return;
                            }
                            const reader = new FileReader();
                            reader.onloadend = () => setImagem(reader.result as string);
                            reader.readAsDataURL(file);
                        }}
                        className={`border rounded-lg px-2 py-2 focus:outline-none focus:ring-2 ${
                            !imagem && erro ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                        }`}
                    />
                </div>
                <div className="flex flex-col justify-end">
                    <button
                        onClick={handleAdd}
                        disabled={carregando}
                        className={`${carregando
                            ? "bg-blue-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                            } text-white font-medium px-6 py-2.5 rounded-lg shadow-sm hover:shadow-md transition`
                        }
                    >
                        {carregando ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg
                                    className="animate-spin h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 256 256"
                                    fill="currentColor"
                                    role="img"
                                    aria-hidden="true"
                                >
                                    <path d="M136,32V64a8,8,0,0,1-16,0V32a8,8,0,0,1,16,0Zm37.25,58.75a8,8,0,0,0,5.66-2.35l22.63-22.62a8,8,0,0,0-11.32-11.32L167.6,77.09a8,8,0,0,0,5.65,13.66ZM224,120H192a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16Zm-45.09,47.6a8,8,0,0,0-11.31,11.31l22.62,22.63a8,8,0,0,0,11.32-11.32ZM128,184a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V192A8,8,0,0,0,128,184ZM77.09,167.6,54.46,190.22a8,8,0,0,0,11.32,11.32L88.4,178.91A8,8,0,0,0,77.09,167.6ZM72,128a8,8,0,0,0-8-8H32a8,8,0,0,0,0,16H64A8,8,0,0,0,72,128ZM65.78,54.46A8,8,0,0,0,54.46,65.78L77.09,88.4A8,8,0,0,0,88.4,77.09Z"></path>
                                </svg>
                                Adicionando...
                            </span>
                        ) : (
                            "Adicionar"
                        )}

                    </button>
                </div>
            </div>
            {erro && (
                <p className="text-red-600 bg-red-50 border border-red-200 rounded-md p-3 text-sm font-medium mb-5">
                    {erro}
                </p>
            )}
            {sucesso && (
                <p className="text-green-600 bg-green-50 border border-green-200 rounded-md p-3 text-sm font-medium mb-5">
                    {sucesso}
                </p>
            )}
            <ul className="space-y-2 ">
                {modelosPagina.map((m) => (
                <li
                    key={m.id}
                    className="bg-white border border-gray-200 p-4 rounded-lg hover:shadow-md shadow-sm transition-all"
                >
                    {editandoId === m.id ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="flex flex-col col-span-2">
                            <label className="text-sm text-gray-600">Nome</label>
                            <input 
                                value={editNome}
                                onChange={(e) => setEditNome(e.target.value)}
                                className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                                    !editNome.trim() && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                }`}
                                placeholder="Nome do modelo"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-sm text-gray-600">Marca</label>
                            <select
                                value={editMarcaId ?? ""}
                                onChange={(e) => 
                                    setEditMarcaId(e.target.value ? Number(e.target.value) : null)
                                }
                                className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                                    !editMarcaId && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                }`}
                            >
                                <option value="">Selecione uma Marca</option>
                                {marcas.map((marca) => (
                                    <option key={marca.id} value={marca.id}>
                                        {marca.nome}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col">
                            <label className="text-sm text-gray-600">Portas</label>
                            <select 
                                value={editPortas ?? ""}
                                onChange={(e) => 
                                    setEditPortas(e.target.value ? Number(e.target.value) : null)
                                }
                                className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                                    !editPortas && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                }`}
                            >
                                <option value="">Portas</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                            </select>
                        </div>
                        <div className="flex flex-col">
                            <label className="text-sm text-gray-600">AirBag</label>
                            <select 
                                value={editAirBag === null ? "" : editAirBag ? "true" : "false"}
                                onChange={(e) =>  
                                    setEditAirBag(
                                        e.target.value === "" ? null : e.target.value === "true"
                                    )
                                }
                                className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                                    !editPortas && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                }`}
                            >
                                <option value="">Air Bag</option>
                                <option value="true">Sim</option>
                                <option value="false">Não</option>
                            </select>
                        </div>
                        <div className="flex flex-col">
                            <label className="text-sm text-gray-600">ABS</label>
                            <select 
                                value={editAbs === null ? "" : editAbs ? "true" : "false"}
                                onChange={(e) => 
                                    setEditAbs(
                                        e.target.value === "" ? null : e.target.value === "true"
                                    )
                                }
                                className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                                    !editPortas && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                }`}
                            >
                                <option value="">ABS</option>
                                <option value="true">Sim</option>
                                <option value="false">Não</option>
                            </select>
                        </div>
                        <div className="flex flex-col col-span-2">
                            <label className="text-sm text-gray-600">Imagem</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    if(!file.type.startsWith("image/")) {
                                        alert("Selecione um arquivo de imagem valido tipo jpg, png, etc..");
                                        return;
                                    }
                                    const reader = new FileReader(); 
                                    reader.onloadend = () => setEditImagem(reader.result as string);
                                    reader.readAsDataURL(file);
                                }}
                                className={`border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                                    !editPortas && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                }`}
                            />
                        </div>
                        <div className="flex justify-end gap-3 sm:col-span-2 lg:col-span-3 mt-2">
                            <button
                                onClick={() => handleSalvarEdit(m.id)}
                                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg transition"
                            >
                                Salvar
                            </button>
                            <button
                                onClick={handleCancelarEdit}
                                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-lg transition"
                            >
                                Cancelar
                            </button>
                        </div>
                        {erroEdicao && (
                            <p className="text-red-600 bg-red-50 border border-red-200 rounded-md p-2 text-sm font-medium mt-2 col-span-full">
                                {erroEdicao}
                            </p>
                        )}
                    </div>
                    ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                            <div>
                                <span className="font-medium text-gray-800 dark:text-gray-100">
                                {m.nome}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm block sm:inline">
                                {" "}
                                ({getMarcaNome(m)}) • {m.numero_portas} portas •{" "}
                                {m.air_bag ? "AirBag" : "Sem AirBag"} • {m.abs ? "ABS" : "Sem ABS"}
                                </span>
                            </div>
                        <div className="flex gap-3 mt-2 sm:mt-0">
                            <button
                                onClick={() => handleEditClick(m)}
                                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                            >
                                Editar
                            </button>
                            <button
                                onClick={() => handleDelete(m.id)}
                                className="text-red-600 dark:text-red-400 hover:underline font-medium"
                            >
                                Remover
                            </button>
                        </div>
                    </div>
                    )}
                </li> 
                ))}
            </ul>
            {totalPagina > 1 && (
                <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
                    <button
                        onClick={() => mudarPagina(paginaAtual - 1)}
                        disabled={paginaAtual === 1}
                        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                    >
                        ← Anterior
                    </button>
                    <span>
                        Página {paginaAtual} de {totalPagina} • Mostrando{" "}
                        {((paginaAtual - 1) * porPagina) + 1}
                        {" "}ao{" "}
                        {Math.min(paginaAtual * porPagina, modelos.length)} de {modelos.length} modelos
                    </span>
                    <button
                        onClick={() => mudarPagina(paginaAtual + 1)}
                        disabled={paginaAtual === totalPagina}
                        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                    >
                    Próxima →
                    </button>
                </div>
            )}
        </div>
    </div>
  );
}