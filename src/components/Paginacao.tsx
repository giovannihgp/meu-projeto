import { useEffect } from "react";

interface PaginacaoProps {
    totalItems: number,
    itemsPorPage: number,
    paginaAtual: number,
    setPaginaAtual: (pagina: number) => void;
}

export default function Paginacao({ totalItems, itemsPorPage, paginaAtual, setPaginaAtual} : PaginacaoProps) {
    const totalPagina = Math.max(1, Math.ceil(totalItems / itemsPorPage));

    useEffect(() => {
        if (paginaAtual > totalPagina) {
            setPaginaAtual(totalPagina);
        }
    }, [totalPagina, paginaAtual, setPaginaAtual]);

    return (
        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
            <button
                onClick={() => setPaginaAtual(paginaAtual - 1)}
                disabled={paginaAtual === 1}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
                ← Anterior
            </button>
            <span>
                Página {paginaAtual} de {totalPagina} • Mostrando {Math.min((paginaAtual - 1) * itemsPorPage + 1, totalItems)} ao {Math.min(paginaAtual * itemsPorPage, totalItems)} de {totalItems}
            </span>
            <button
                onClick={() => setPaginaAtual(paginaAtual + 1)}
                disabled={paginaAtual === totalPagina}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
                Próxima →
            </button>
        </div>
    );
}