"use client";
import { useState } from "react";
import { useCatalog } from "../hooks/useCatalog";
import { useChristmasCatalog } from "../hooks/useChristmasCatalog";
import Image from "next/image";

type MenuType = "tradicional" | "natal";

export function Catalog() {
    const { catalogData } = useCatalog();
    const { christmasCatalogData } = useChristmasCatalog();

    const [menuAtivo, setMenuAtivo] = useState<MenuType>("tradicional");
    const isNatal = menuAtivo === "natal";
    const listaAtual = isNatal ? christmasCatalogData : catalogData;

    const [categoriaAtiva, setCategoriaAtiva] = useState(catalogData[0].title);
    const categoriaAtual =
        listaAtual.find((cat) => cat.title === categoriaAtiva) || listaAtual[0];

    const handleTrocarMenu = (menu: MenuType) => {
        setMenuAtivo(menu);
        const novaLista = menu === "natal" ? christmasCatalogData : catalogData;
        setCategoriaAtiva(novaLista[0].title);
    };

    const tema = {
        texto: isNatal ? "text-[#6B1D2B]" : "text-secundaria",
        textoSuave: isNatal
            ? "text-[#6B1D2B]/60 hover:text-[#6B1D2B]"
            : "text-secundaria/60 hover:text-secundaria",
        textoDescricao: isNatal ? "text-[#6B1D2B]/85" : "text-secundaria/85",
        textoCorpo: isNatal ? "text-[#6B1D2B]/90" : "text-secundaria/90",
        textoPlaceholder: isNatal ? "text-[#6B1D2B]/50" : "text-secundaria/50",
        destaqueBg: isNatal ? "bg-[#536B42]" : "bg-primaria",
        destaqueTexto: isNatal ? "text-[#536B42]" : "text-primaria",
        bordaMenu: isNatal
            ? "border-[#536B42]/30"
            : "border-primaria-superclara/50",
        bordaCard: isNatal ? "border-[#536B42]/30" : "border-primaria/25",
        bordaSuave: isNatal ? "border-[#536B42]/20" : "border-primaria/20",
        bordaTabelaHeader: isNatal
            ? "border-[#536B42]/35"
            : "border-primaria/30",
        bordaTabelaRow: isNatal
            ? "border-[#536B42]/15 hover:bg-[#536B42]/5"
            : "border-primaria/15 hover:bg-primaria/5",
        bordaInfo: isNatal ? "border-[#536B42]" : "border-primaria",
        markerInfo: isNatal ? "marker:text-[#536B42]" : "marker:text-primaria",
    };

    return (
        <section id="catalogo" className="px-3 sm:px-6 py-12 md:py-20 bg-white">
            <div className="max-w-6xl mx-auto">
                <h2 className="sr-only">Nosso Cardápio</h2>

                {/* SELETOR PRINCIPAL: Tradicional vs Especial de Natal */}
                <div
                    className={`flex flex-wrap justify-center gap-6 sm:gap-12 mb-8 md:mb-10 border-b-2 pb-3 transition-colors duration-300 ${tema.bordaMenu}`}
                >
                    <button
                        type="button"
                        onClick={() => handleTrocarMenu("tradicional")}
                        className={`cursor-pointer touch-manipulation font-sans text-2xl sm:text-3xl md:text-4xl px-2 pb-2 transition-all relative ${
                            !isNatal ? `${tema.texto} font-bold` : tema.textoSuave
                        }`}
                    >
                        Cardápio Tradicional
                        {!isNatal && (
                            <span
                                className={`absolute bottom-0 left-0 w-full h-1.5 rounded-t-md transition-colors duration-300 ${tema.destaqueBg}`}
                            ></span>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => handleTrocarMenu("natal")}
                        className={`cursor-pointer touch-manipulation font-sans text-2xl sm:text-3xl md:text-4xl px-2 pb-2 transition-all relative ${
                            isNatal ? `${tema.texto} font-bold` : tema.textoSuave
                        }`}
                    >
                        Cardápio Especial de Natal
                        {isNatal && (
                            <span
                                className={`absolute bottom-0 left-0 w-full h-1.5 rounded-t-md transition-colors duration-300 ${tema.destaqueBg}`}
                            ></span>
                        )}
                    </button>
                </div>

                {/* SUBMENU DE CATEGORIAS */}
                <div
                    className={`flex flex-wrap justify-center gap-3 sm:gap-7 mb-8 md:mb-12 border-b-2 pb-2 transition-colors duration-300 ${tema.bordaMenu}`}
                >
                    {listaAtual.map((category) => (
                        <button
                            key={category.title}
                            onClick={() => setCategoriaAtiva(category.title)}
                            onTouchStart={() => setCategoriaAtiva(category.title)}
                            type="button"
                            className={`cursor-pointer touch-manipulation font-sans text-base sm:text-xl px-2 pb-2 transition-all relative ${
                                categoriaAtual.title === category.title
                                    ? `${tema.texto} font-bold`
                                    : tema.textoSuave
                            }`}
                        >
                            {category.title}
                            {categoriaAtual.title === category.title && (
                                <span
                                    className={`absolute bottom-0 left-0 w-full h-1 rounded-t-md transition-colors duration-300 ${tema.destaqueBg}`}
                                ></span>
                            )}
                        </button>
                    ))}
                </div>

                {/* GRID DE PRODUTOS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {categoriaAtual.items.map((product) => (
                        <div
                            key={product.id}
                            className={`flex flex-col border rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300 h-full ${tema.bordaCard}`}
                        >
                            <div className="flex flex-col flex-grow">
                                <h4
                                    className={`font-sans text-2xl sm:text-3xl font-bold mb-3 leading-tight transition-colors duration-300 ${tema.texto}`}
                                >
                                    {product.name}
                                </h4>

                                {/* IMAGEM DO PRODUTO */}
                                <div
                                    className={`w-full aspect-video sm:aspect-square bg-white rounded-xl mb-5 flex items-center justify-center overflow-hidden relative shadow-inner border shrink-0 transition-colors duration-300 ${tema.bordaSuave}`}
                                >
                                    {product.image ? (
                                        <Image
                                            src={product.image}
                                            alt={`Foto de ${product.name}`}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <span
                                            className={`font-sans text-sm sm:text-base px-2 text-center ${tema.textoPlaceholder}`}
                                        >
                                            [ Foto de {product.name} ]
                                        </span>
                                    )}
                                </div>

                                {product.description && (
                                    <p
                                        className={`font-serif text-base sm:text-lg mb-5 leading-relaxed ${tema.textoDescricao}`}
                                    >
                                        {product.description}
                                    </p>
                                )}

                                {/* BLOCO DE RECHEIOS */}
                                {product.fillingsList && (
                                    <div
                                        className={`mt-auto pt-4 border-t space-y-3 font-serif text-sm sm:text-base ${tema.bordaSuave} ${tema.textoCorpo}`}
                                    >
                                        {product.fillingsList.classicos && (
                                            <p className="leading-relaxed">
                                                <strong
                                                    className={`font-bold block sm:inline text-base ${tema.texto}`}
                                                >
                                                    Recheios Clássicos:{" "}
                                                </strong>
                                                {product.fillingsList.classicos.join(", ")}
                                            </p>
                                        )}
                                        {product.fillingsList.especiais && (
                                            <p className="leading-relaxed">
                                                <strong
                                                    className={`font-bold block sm:inline text-base ${tema.texto}`}
                                                >
                                                    Recheios Especiais:{" "}
                                                </strong>
                                                {product.fillingsList.especiais.join(", ")}
                                            </p>
                                        )}
                                        {product.fillingsList.premium && (
                                            <p className="leading-relaxed">
                                                <strong
                                                    className={`font-bold block sm:inline text-base ${tema.texto}`}
                                                >
                                                    Recheios Premium:{" "}
                                                </strong>
                                                {product.fillingsList.premium.join(", ")}
                                            </p>
                                        )}
                                    </div>
                                )}

                                {/* PRODUTO SIMPLES COM PREÇO OU TAMANHO */}
                                {(product.sizes || product.filling || product.price) &&
                                    !product.fillingsList && (
                                        <div
                                            className={`mt-auto pt-4 border-t space-y-2 font-serif text-sm sm:text-base ${tema.bordaSuave} ${tema.textoCorpo}`}
                                        >
                                            {product.sizes && (
                                                <p>
                                                    <strong className={`font-bold ${tema.texto}`}>
                                                        Tam:
                                                    </strong>{" "}
                                                    {product.sizes}
                                                </p>
                                            )}
                                            {product.filling && (
                                                <p>
                                                    <strong className={`font-bold ${tema.texto}`}>
                                                        Opções:
                                                    </strong>{" "}
                                                    {product.filling}
                                                </p>
                                            )}
                                            {product.price && (
                                                <p
                                                    className={`font-sans font-bold text-lg sm:text-xl mt-2 transition-colors duration-300 ${tema.destaqueTexto}`}
                                                >
                                                    {product.price}
                                                </p>
                                            )}
                                        </div>
                                    )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* TABELA DE PESOS E TAMANHOS */}
                {categoriaAtual.sizeChart && (
                    <div
                        className={`mt-14 sm:mt-18 overflow-x-auto bg-fundo border p-5 sm:p-8 rounded-2xl shadow-sm transition-colors duration-300 ${tema.bordaCard}`}
                    >
                        <h3
                            className={`text-2xl sm:text-3xl font-sans font-bold mb-6 text-center md:text-left ${tema.texto}`}
                        >
                            Pessoas e Tamanhos
                        </h3>
                        <table
                            className={`w-full text-left border-collapse font-serif text-base sm:text-lg ${tema.textoCorpo}`}
                        >
                            <thead>
                                <tr
                                    className={`border-b-2 text-base sm:text-xl font-sans ${tema.bordaTabelaHeader} ${tema.texto}`}
                                >
                                    <th className="py-3 px-3 sm:px-4 font-bold whitespace-nowrap">
                                        Diâmetro (aro)
                                    </th>
                                    <th className="py-3 px-3 sm:px-4 font-bold">Fatias</th>
                                    <th className="py-3 px-3 sm:px-4 font-bold">
                                        Peso (aproximado)
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {categoriaAtual.sizeChart.map((row, index) => (
                                    <tr
                                        key={index}
                                        className={`border-b transition-colors ${tema.bordaTabelaRow}`}
                                    >
                                        <td
                                            className={`py-3.5 px-3 sm:px-4 font-bold whitespace-nowrap ${tema.texto}`}
                                        >
                                            {row.diameter}
                                        </td>
                                        <td className="py-3.5 px-3 sm:px-4">{row.slices}</td>
                                        <td className="py-3.5 px-3 sm:px-4">{row.weight}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* INFORMAÇÕES IMPORTANTES */}
                {categoriaAtual.importantInfo &&
                    categoriaAtual.importantInfo.length > 0 && (
                        <div
                            className={`mt-10 md:mt-14 bg-fundo border-l-4 p-6 sm:p-8 rounded-r-2xl shadow-sm transition-colors duration-300 ${tema.bordaInfo}`}
                        >
                            <h3
                                className={`text-xl sm:text-2xl font-sans font-bold mb-4 ${tema.texto}`}
                            >
                                Informações Importantes
                            </h3>
                            <ul
                                className={`list-disc pl-5 md:pl-6 space-y-3 font-serif text-base sm:text-lg ${tema.textoDescricao} ${tema.markerInfo}`}
                            >
                                {categoriaAtual.importantInfo.map((info, idx) => (
                                    <li key={idx} className="leading-relaxed">
                                        {info}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
            </div>
        </section>
    );
}