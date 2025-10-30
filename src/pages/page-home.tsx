import Container from "../components/container";
import Card from "../components/card";
import type { Marca } from "../types/marca";
import type { Modelo } from "../types/modelo";
import { useEffect, useState } from "react";
import { getModelos } from "../api/modelos";
import { getMarcas } from "../api/marcas";

export default function PageHome() {
    
    const [marcas, setMarcas] = useState<Marca[]>([]);
    const [modelos, setModelos] = useState<Modelo[]>([]);

    useEffect(() => {
        getModelos().then(setModelos).catch(console.error);
        getMarcas().then(setMarcas).catch(console.error);
    }, []);

    return (
        <>
            <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 text-center shadow-lg">
                <div className="max-w-3xl mx-auto px-4">
                    <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
                        Bem vindo ao Sistema de Veículos
                    </h1>
                    <p className="text-lg opacity-90 leading-relaxed">
                        Expore nossa lista de <span className="font-semibold">marcas</span> e{" "}
                        <span className="font-semibold">modelos</span> registrados.
                    </p>
                </div>
            </section>
            <Container>
                <Card className="mt-14 mb-5 p-10 max-w-4xl mx-auto shadow-xl rounded-3xl border border-gray-100 bg-white/80 backdrop-blur-sm">
                    <p className="text-center font-bold text-2xl pb-7">
                        Sobre o projeto
                    </p>
                    <p className="leading-relaxed">
                        Este projeto consiste em um site dinâmico que integra tecnologias modernas no front-end e uma base sólida no back-end. 
                    </p>
                    <p className="leading-relaxed pb-1">    
                        A interface foi desenvolvida do zero utilizando <span className="font-semibold"> React + TypeScript (Vite)</span>, buscando boa performance, organização e experiência de usuário.
                    </p>
                    <p className="leading-relaxed pt-1">
                        No back-end, utilizei uma estrutura em <span className="font-semibold">Laravel (PHP)</span> que já havia sido criada anteriormente, quando eu estava estudando sobre APIs e desenvolvimento server-side. Esse projeto original fazia parte de um sistema de <span className="font-semibold">aluguel de carros</span>, permitindo cadastrar <span className="font-semibold">marcas, modelos, veículos e descrições</span>.
                    </p>
                    <p className="leading-relaxed pb-1">
                        Como essa base já estava funcional e bem estruturada, decidi <span className="font-semibold">reaproveitá-la</span> em vez de criar tudo novamente. Isso tornou o desenvolvimento mais ágil e permitiu focar na evolução do front-end.
                    </p>
                    <p className="leading-relaxed pt-1">
                        Para este site dinâmico, implementei principalmente as funcionalidades de <span className="font-semibold">marcas e modelos</span>, pois estender para veículos e demais informações demandaria mais tempo do que eu tinha disponível no momento. Ainda assim, o projeto reflete bem a integração entre front-end e back-end e consolida meus estudos em <span className="font-semibold">React, TypeScript e Laravel</span>, além do uso de CRUDs completos.
                    </p>
                </Card>
            </Container>
            <section className="py-20 bg-gray-50 my-7">
                <h2 className="text-center text-3xl font-bold text-gray-800 mb-10">
                    Marcas Registradas
                </h2>
                <ul className="max-w-2xl mx-auto space-y-3 px-6">
                    {marcas.map((m) => (
                        <li
                            key={m.id}
                            className="flex items-center justify-between px-6 py-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200"
                        >
                            <span className="font-medium text-gray-800">{m.nome}</span>
                            <span className="text-sm text-gray-500">#{m.id}</span>
                        </li>
                    ))}
                </ul>
            </section>
                <h2 className="text-center text-3xl font-bold text-gray-800 mb-12">
                    Modelos registrados
                </h2>
            <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-1 gap-6 px-8 pd-16 my-12">
                {modelos.map((modelo) => {
                    const marca = marcas.find((m) => m.id === modelo.marca_id);
                    return (
                        <div 
                            key={modelo.id}
                            className="bg-white rounded-2xl shadow-md hover:shadow-x1 transition-shadow duration-300 overflow-hidden border border-gray-200"
                        >
                            <img 
                                src={modelo.imagem || "https://placehold.co/300x200?text=Sem+Imagem"}
                                alt={modelo.nome}
                                className="w-auto h-48 object-cover"
                            />
                            <div className="p-5">
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                    {modelo.nome}
                                </h2>
                                <p className="text-sm text-gray-500 mb-3">
                                    Marca: {" "}
                                    <span className="font-medium text-gray-700">
                                        {marca ? marca.nome : "Desconhecida"}
                                    </span>
                                </p>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>{modelo.numero_portas} Portas</li>
                                    <li>{modelo.air_bag ? "Com Air Bag" : "Sem Air Bag"}</li>
                                    <li>{modelo.abs ? "Com ABS" : "Sem ABS"}</li>
                                </ul>
                            </div>
                        </div>
                    );
                })}
            </div>
            
        </>       
    );
}