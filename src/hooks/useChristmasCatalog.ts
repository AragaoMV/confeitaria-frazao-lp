import { CatalogCategory } from "../models/Product";

export function useChristmasCatalog() {
    const infoNatalPadrao = [
        " Nossa produção é artesanal e as vagas são limitadas. Encomende com antecedência para garantir sua data.",
        " Produtos artesanais, com validade de até 5 dias. Recomendamos recebê-los próximo à data de consumo.",
        " Reembolso integral até 3 dias úteis antes da entrega. Após esse prazo, o sinal ficará como crédito por até 3 meses.",
        " As reservas são feitas mediante pagamento integral da encomenda. Reserve seu horário no ato da reserva."
    ];

    const christmasCatalogData: CatalogCategory[] = [
        {
            title: "Rabanadas",
            items: [
                {
                    id: "natal-rabanada-tradicional",
                    name: "Rabanada Tradicional",
                    description: "O clássico sabor do pão de mel em uma versão recheada e coberta de chocolate que derrete na boca.",
                    price: "Unidade: R$ 8,90 | 10 unidades: R$ 85,00"
                },
                {
                    id: "natal-rabanada-recheada",
                    name: "Rabanadas Recheadas",
                    description: "Disponível por unidade, Combo P (5 unidades) ou Combo G (10 unidades).",
                    filling: "Doce de leite, Ninho e Banana nevada",
                    price: "Unidade: R$ 14,00"
                },
                {
                    id: "natal-rabanada-gourmet",
                    name: "Rabanada Recheada Gourmet",
                    description: "Recheio de Nutella",
                    price: "Unidade: R$ 10,90 | Combo (10 un.): R$ 105,90"
                }
            ],
            importantInfo: [
                "Validade: até 3 dias após a fabricação.",
                "Conservação: sob refrigeração.",
                ...infoNatalPadrao
            ]
        },
        {
            title: "Travessas",
            items: [
                {
                    id: "natal-travessas",
                    name: "Sobremesas na Travessa",
                    sizes: "P (1L) | G (2L)",
                    filling: "Bombom de morango, Bombom de uva, Banoffee e Torta de limão",
                    price: "P (1L): R$ 109,90 | G (2L): R$ 189,90"
                }
            ],
            importantInfo: [
                "Validade: até 5 dias após a fabricação.",
                "Conservação: na geladeira.",
                ...infoNatalPadrao
            ]
        },
        {
            title: "Guirlandas",
            items: [
                {
                    id: "natal-guirlanda-tropical",
                    name: "Guirlanda Tropical",
                    price: "R$ 179,90"
                },
                {
                    id: "natal-guirlanda-kinder",
                    name: "Guirlanda Kinder",
                    price: "R$ 189,90"
                }
            ],
            importantInfo: [
                "Validade: até 5 dias após a fabricação.",
                "Conservação: na geladeira.",
                ...infoNatalPadrao
            ]
        },
        {
            title: "Chocotones Clássicos",
            items: [
                {
                    id: "natal-chocotone-classico-brigadeiro",
                    name: "Brigadeiro",
                    description: "Recheado com brigadeiro belga. Finalizado com ganache e brigadeiros de chocolate.",
                    sizes: "Peso aprox. 900g | Rende 12 porções",
                    price: "R$ 89,90"
                },
                {
                    id: "natal-chocotone-classico-dois-amores",
                    name: "Dois Amores",
                    description: "Recheado com brigadeiro tradicional e brigadeiro de Ninho. Finalizado com ganache de chocolate.",
                    sizes: "Peso aprox. 900g | Rende 12 porções",
                    price: "R$ 89,90"
                },
                {
                    id: "natal-chocotone-classico-doce-de-leite",
                    name: "Doce de Leite",
                    description: "Recheado com doce de leite cozido na panela de pressão. Finalizado com doce de leite e nozes.",
                    sizes: "Peso aprox. 900g | Rende 12 porções",
                    price: "R$ 89,90"
                }
            ],
            importantInfo: [
                "Validade: até 5 dias após a fabricação.",
                ...infoNatalPadrao
            ]
        },
        {
            title: "Chocotones Premium",
            items: [
                {
                    id: "natal-chocotone-premium-1",
                    name: "Chocotone Premium (Em breve)",
                    description: "Placeholder para descrição e sabores dos chocotones premium.",
                    price: "Valor a definir"
                }
            ],
            importantInfo: infoNatalPadrao
        },
        {
            title: "Pudim",
            items: [
                {
                    id: "natal-pudim-1",
                    name: "Pudim (Em breve)",
                    description: "Placeholder para descrição e tamanhos do pudim natalino.",
                    price: "Valor a definir"
                }
            ],
            importantInfo: infoNatalPadrao
        },
        {
            title: "Modelados",
            items: [
                {
                    id: "natal-modelado-1",
                    name: "Doce Modelado Natalino (Em breve)",
                    description: "Placeholder para descrição e opções dos doces modelados de Natal.",
                    price: "Valor a definir"
                }
            ],
            importantInfo: infoNatalPadrao
        },
        {
            title: "Biscoitos para presentear",
            items: [
                {
                    id: "natal-biscoito-1",
                    name: "Biscoitos Natalinos (Em breve)",
                    description: "Placeholder para descrição e kits de biscoitos para presentear.",
                    price: "Valor a definir"
                }
            ],
            importantInfo: infoNatalPadrao
        }
    ];

    return { christmasCatalogData };
}