import Container from "../components/container";
import Text from "../components/text";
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
                <Card className="mt-14 p-10 max-w-4xl mx-auto shadow-xl rounded-3xl border border-gray-100 bg-white/80 backdrop-blur-sm">
                    <Text as="h2" className="text-center font-bold text-2xl pb-4 text-gray-800">
                        Sobre o projeto
                    </Text>
                    <Text as="p" className="text-gray-600 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam in ligula mi. Praesent mattis risus eget elit tincidunt malesuada. Nunc ut tempus quam, vel gravida enim. Quisque volutpat porttitor vestibulum. Etiam facilisis augue urna, non iaculis quam tristique cursus. Vivamus viverra tortor eget lectus pharetra egestas. Curabitur sed leo velit. Donec iaculis sagittis libero, quis iaculis metus faucibus pharetra. Nullam tincidunt, ante eu ornare molestie, ex dolor ultrices augue, nec suscipit leo elit vel libero. Morbi in tincidunt eros. Cras ligula ante, tincidunt eu euismod ac, sodales sed magna. Etiam eget molestie enim.
                    </Text>
                    <Text as="p" className="mt-4 text-gray-600 leading-relaxed">
                        Ut efficitur laoreet blandit. Sed fringilla, purus a auctor gravida, quam risus vestibulum ante, vel maximus purus felis pretium nibh. Nam dolor lectus, hendrerit id ipsum nec, tempus blandit justo. Sed condimentum risus eu dolor tristique, sed scelerisque augue finibus. Nam et libero ligula. Nullam eget nunc et leo tincidunt malesuada vel ut dolor. Sed auctor eleifend lectus at ullamcorper. Curabitur pellentesque nunc et velit semper, ac lacinia nisl fermentum. Duis convallis fermentum turpis sit amet semper. Nunc imperdiet laoreet volutpat. Vestibulum pharetra aliquam quam, quis posuere enim porta sit amet. Proin sodales elit sit amet ornare cursus.
                    </Text>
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