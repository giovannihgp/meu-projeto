import { useEffect, useState } from "react";
import type { Marca } from "../types/marca";
import type { Modelo } from "../types/modelo";
import { getMarcas, addMarca, deleteMarca, updateMarca } from "../api/marcas";
import { getModelos } from "../api/modelos";

export default function MarcasPage() {
    const [marcas, setMarcas] = useState<Marca[]>([]);
    const [modelos, setModelos] = useState<Modelo[]>([]);
    const [nome, setNome] = useState("");
    const [editandoId, setEditandoId] = useState<number | null>(null);
    const [editNome, setEditNome] = useState("");
    const [erro, setErro] = useState("");
    const [erroEdicao, setErroEdicao] = useState<{ [id: number]: string }>({});
    const [sucesso, setSucesso] = useState("");
    const [loadingInicial, setLoadingInicial] = useState(true);
    const [carregando, setCarregando] = useState(false);
    const [confirmarDeletId, setConfirmarDeletId] = useState<number | null>(null);

    const [paginaAtual, setPaginaAtual] = useState(1);
    const porPagina = 5;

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

    const totalPagina = Math.ceil(marcas.length / porPagina);
    const marcasPagina = marcas.slice(
        (paginaAtual - 1) * porPagina,
        paginaAtual * porPagina
    );

    const modelosDaMarca = (marcaId: number) =>
        modelos.filter((mod) => mod.marca_id === marcaId);

    const handleAdd = async () => {
        if (carregando) return;
        if (!nome.trim()) {
            setErro("O nome da marca é obrigatório.");
            setTimeout(() => setErro(""), 4000);
            return;
        }
        try {
            setCarregando(true);
            const nova = await addMarca(nome);
            setMarcas([...marcas, nova]);
            setNome("");
            setSucesso("Marca criada com sucesso!");
            setTimeout(() => setSucesso(""), 4000);
        } catch (err: any) {
            console.error(err);
            setErro("Erro ao adicionar marca.");
            setTimeout(() => setErro(""), 4000);
        } finally {
            setCarregando(false);
        }
    };

    const handleEditarClick = (m: Marca) => {
        setEditandoId(m.id);
        setEditNome(m.nome);
        setConfirmarDeletId(null);
    };

    const handleCancelarEdit = () => {
        setEditandoId(null);
        setEditNome("");
        setErroEdicao("");
    };

    const handleSalvarEdit = async (id: number) => {
        if (!editNome.trim()) {
            setErroEdicao({ [id]: "O nome da marca é obrigatório." });
            setTimeout(() => setErroEdicao({}), 4000);
            return;
        }
        try {
            const marcaAtualizada = await updateMarca(id, editNome);
            setMarcas(marcas.map((m) => (m.id === id ? marcaAtualizada : m)));
            handleCancelarEdit();
        } catch (err) {
            console.error(err);
            setErroEdicao({ [id]: "Erro ao atualizar marca." });
            setTimeout(() => setErroEdicao({}), 4000);
        }
    };

    const handleConfirmarDelet = (id: number) => {
        setConfirmarDeletId(id);
        setEditandoId(null);
    };

    const handleCancelarDelet = () => {
        setConfirmarDeletId(null);
    };

    const handleDelete = async (id: number) => {
        const modelosRelacionados = modelosDaMarca(id);
        if (modelosRelacionados.length > 0) {
            setErro(`Não é possível remover. Existem ${modelosRelacionados.length} modelos associados.`);
            setTimeout(() => setErro(""), 4000);
            return;
        }
        try {
            await deleteMarca(id);
            setMarcas(marcas.filter((m) => m.id !== id));
            setConfirmarDeletId(null);
        } catch (err) {
            console.error(err);
            setErro("Erro ao deletar marca.");
            setTimeout(() => setErro(""), 4000);
        }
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
                    <p className="text-gray-700 font-medium">Carregando marcas...</p>
                </div>
            </div>
        );
    }

    return (
    <div className="min-h-screen bg-gray-100 p-8 mt-15">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 max-w-3xl mx-auto mt-10">
                <h1 className="text-2xl font-semibold mb-4 text-gray-800">Cadastro Marcas</h1>
                <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 mb-6">
                    <div className="flex-1 flex flex-col">
                        <label className="text-sm font-semibold text-gray-700 mb-1">Nome da Marca:</label>
                        <input
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Nova marca"
                            className={`border rounded-lg px-3 py-2 text-gray-800 dark:text-gray-100 
                                        placeholder-gray-400 dark:placeholder-gray-500 
                                        focus:outline-none transition-colors duration-200
                                        ${!nome.trim() && erro
                                        ? "border-red-500 ring-2 ring-red-300"
                                        : "border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
                            }`}
                        />
                    </div>
                    <button
                        onClick={handleAdd}
                        disabled={carregando}
                        className={`px-6 py-2.5 rounded-lg font-semibold text-white shadow-sm transition-all
                                        ${carregando
                                        ? "bg-blue-400 cursor-not-allowed opacity-80"
                                        : "bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
                        }`}
                    >
                        {carregando ? "Adicionando..." : "Adicionar"}
                    </button>
                </div>

                {erro && <p className="text-red-600 bg-red-50 border border-red-200 rounded-md p-2 mb-4">{erro}</p>}
                {sucesso && <p className="text-green-600 bg-green-50 border border-green-200 rounded-md p-2 mb-4">{sucesso}</p>}

                <ul className="space-y-2">
                    {marcasPagina.map((m) => {
                        const modelosRelacionados = modelosDaMarca(m.id);

                        return (
                            <li
                                key={m.id}
                                className="flex flex-col sm:flex-row sm:items-center justify-between bg-gray-50 px-4 py-2 rounded-lg border hover:bg-gray-100 transition"
                            >
                                {editandoId === m.id ? (
                                    <div className="flex flex-1 items-center gap-2">
                                        <input
                                            value={editNome}
                                            onChange={(e) => setEditNome(e.target.value)}
                                            className={`flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 placeholder-red-600 focus:placeholder-red-600 ${
                                                !editNome.trim() && erroEdicao ? "border-red-500 ring-red-300" : "border-gray-300 focus:ring-blue-500"
                                            }`}
                                            placeholder={erroEdicao[m.id] ? "O nome da marca é obrigatório." : ""}
                                        />
                                        <button
                                            onClick={() => handleSalvarEdit(m.id)}
                                            className="bg-green-600 hover:bg-green-700 text-white rounded-md font-semibold py-1 px-2"
                                        >
                                            Salvar
                                        </button>
                                        <button
                                            onClick={handleCancelarEdit}
                                            className="bg-red-500 hover:bg-red-600 text-white rounded-md font-semibold py-1 px-2"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                ) : confirmarDeletId === m.id ? (
                                    <div className="flex flex-col gap-2">
                                        {modelosRelacionados.length > 0 ? (
                                            <>
                                                <span className="text-red-600 font-medium">
                                                    O modelo "{m.nome}" não pode ser removido enquanto houver modelos associados.
                                                </span>
                                                <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-sm text-gray-700">
                                                    <p className="font-semibold text-red-700 mb-1">
                                                        {modelosRelacionados.length === 1
                                                            ? "O seguinte modelo precisa ser excluído antes:"
                                                            : "Os seguintes modelos precisam ser excluídos antes:"}
                                                    </p>
                                                    <ul className="list-disc pl-5">
                                                        {modelosRelacionados.map((mod) => (
                                                            <li key={mod.id}>{mod.nome}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </>
                                        ) : (
                                            <span className="text-red-600 font-medium">
                                                Tem certeza que deseja remover a marca "{m.nome}"?
                                            </span>
                                        )}
                                        <div className="flex gap-2 mt-2">
                                            {modelosRelacionados.length === 0 && (
                                                <button
                                                    onClick={() => handleDelete(m.id)}
                                                    className="bg-red-600 hover:bg-red-700 text-white rounded-md font-semibold px-3 py-1"
                                                >
                                                    Confirmar
                                                </button>
                                            )}
                                            <button
                                                onClick={handleCancelarDelet}
                                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-md font-semibold px-3 py-1"
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-1 justify-between items-center">
                                        <span className="text-gray-700">{m.nome}</span>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleEditarClick(m)}
                                                className="text-blue-600 hover:text-blue-800"
                                            >
                                                Editar
                                            </button>
                                            <button
                                                onClick={() => handleConfirmarDelet(m.id)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                Remover
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </li>
                        );
                    })}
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
                            Página {paginaAtual} de {totalPagina} • Mostrando {((paginaAtual - 1) * porPagina) + 1} ao {Math.min(paginaAtual * porPagina, marcas.length)} de {marcas.length} marcas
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