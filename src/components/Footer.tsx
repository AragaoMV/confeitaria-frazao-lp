import Image from "next/image"; 
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { SiIfood } from "react-icons/si";
import { MdSchool } from "react-icons/md";

export function Footer() {
    return (
        <footer id="contato" className="bg-secundaria text-fundo pt-16 pb-8 px-6">
            
            {/* CONTEÚDO PRINCIPAL DO FOOTER (Colunas) */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12 mb-12">

                <div className="flex flex-col text-left md:w-1/3">
                    <Image 
                        src="/imagens/footer/monograma.png" 
                        alt="Monograma Confeitaria Marcela" 
                        width={120} 
                        height={120} 
                        className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] mx-auto md:mx-0 object-cover mb-5 border-2 border-primaria-clara/30 rounded-full" 
                    />

                    <h3 className="text-3xl font-sans mb-4 text-primaria-clara">Marcela Frazão Doces</h3>
                    <p className="font-serif opacity-80 mb-8 md:mb-10">
                        Doces artesanais feitos com amor. Entregamos o melhor da confeitaria pra você,
                        trazendo alegria no seu dia a dia.
                    </p>

                    <div className="font-serif text-sm opacity-60 space-y-1 mt-auto">
                        <p>© {new Date().getFullYear()} Marcela Frazão Doces</p>
                        <p>Todos os direitos reservados.</p>
                    </div>
                </div>

                {/* COLUNA DIREITA: Grid com Contatos e Links */}
                <div className="grid grid-cols-2 gap-6 md:gap-16 md:w-auto mt-6 md:mt-0">

                    {/* Coluna de Contato */}
                    <div className="flex flex-col text-left">
                        <h4 className="font-sans text-lg md:text-xl font-bold mb-4 md:mb-6 text-primaria-clara">Contato</h4>

                        <div className="font-serif space-y-2 opacity-90 mb-6 text-sm md:text-base">
                            <p>marcelafrazaoca@gmail.com</p>
                            <p>+55 (61) 98303-0191</p>
                        </div>

                        {/* Ícones Sociais */}
                        <div className="flex gap-3 mt-auto">
                            <a 
                                href="https://www.instagram.com/marcelafrazaodoces/" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-fundo text-secundaria p-2.5 rounded-full hover:bg-primaria hover:text-fundo transition-colors"
                            >
                                <FaInstagram size={18} />
                            </a>
                            <a 
                                href="https://hotm.io/7YkYPDy" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-fundo text-secundaria p-2.5 rounded-full hover:bg-primaria hover:text-fundo transition-colors"
                            >
                                <MdSchool size={18} />
                            </a>
                            <a 
                                href="https://wa.me/5561983030191" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-fundo text-secundaria p-2.5 rounded-full hover:bg-primaria hover:text-fundo transition-colors"
                            >
                                <FaWhatsapp size={18} />
                            </a>
                            <a 
                                href="https://www.ifood.com.br/delivery/valparaiso-de-goias-go/marcela-frazao-doces-ypiranga/51ff5380-868e-44eb-ae80-9a87aaf29f6f?utm_medium=share" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-fundo text-secundaria p-2.5 rounded-full hover:bg-primaria hover:text-fundo transition-colors"
                            >
                                <SiIfood size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Coluna de Navegação */}
                    <div className="flex flex-col text-left">
                        <h4 className="font-sans text-lg md:text-xl font-bold mb-4 md:mb-6 text-primaria-clara">Navegação</h4>
                        <nav className="flex flex-col gap-3 font-serif opacity-90 text-sm md:text-base">
                            <a href="#sobre" className="hover:text-primaria transition-colors w-fit">Sobre Nós</a>
                            <a href="#catalogo" className="hover:text-primaria transition-colors w-fit">Catálogo</a>
                            <a href="#pedir" className="hover:text-primaria transition-colors w-fit">Como Pedir</a>
                        </nav>
                    </div>

                </div>
            </div>

            {/* BARRA INFERIOR: Seus Créditos de Desenvolvedor */}
            <div className="max-w-6xl mx-auto border-t border-fundo/20 pt-8 mt-4 flex flex-col items-center justify-center text-center">
                <p className="text-primaria-clara font-bold text-sm md:text-base tracking-wide">
                    Desenvolvido por Marcos Aragão
                </p>
                <p className="text-primaria-clara/70 text-xs md:text-sm mt-1 font-serif">
                    Contato: aragaomvs@gmail.com
                </p>
            </div>

        </footer>
    );
}