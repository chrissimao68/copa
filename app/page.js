import Image from "next/image";
import { Trophy, Star } from "lucide-react";
import Header from "../components/header";
import Footer from "../components/footer";

export default async function Home() {
  return (
    <div className="w-full flex flex-col font-sans">
      <Header />

      <main className=" w-full h-165 flex flex-col items-center justify-center gap-6 bg-[url('/descricao2.png')] bg-cover bg-center mb-10"></main>
      <section className="w-full  flex flex-col items-center justify-center gap-6 mb-20 ">
        <p className="w-3/4 text-center text-xl text-gray-900">
          <strong>
            Bem-vindo ao portal da Seleção Brasileira para a Copa do Mundo de
            2026!
          </strong>
          Aqui você acompanha tudo sobre a caminhada do Brasil rumo ao
          hexacampeonato mundial. Conheça os jogadores convocados, confira
          estatísticas, posições, clubes atuais, calendário de partidas,
          notícias, histórico da seleção e{" "}
          <strong>informações completas sobre a Copa do Mundo de 2026</strong>.
          Um espaço criado para os torcedores que vivem a paixão pelo futebol e
          querem ficar por dentro de cada detalhe da maior seleção da história
          do esporte.
        </p>
        <div className="w-full flex items-center justify-center gap-5 mt-10 mb-10">
          <div className="w-45 h-1 bg-black "></div>
          <Star className=" fill-yellow-400 text-yellow-400" />
          <Star className=" fill-yellow-400 text-yellow-400" size={40} />
          <h2 className="text-5xl font-bold font-sans  ">NOSSOS CRAQUES</h2>
          <Star className=" fill-yellow-400 text-yellow-400" size={40} />
          <Star className=" fill-yellow-400 text-yellow-400" />
          <div className="w-45 h-1 bg-black "></div>
        </div>
        <div className="w-full  flex items-center justify-around  ">
          <div className="w-75 h-100 bg-linear-to-br from-blue-950 via-blue-800 to-sky-500 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-black/50 border border-blue-300">
            <Image
              src="/neymar.png"
              alt="Neymar"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">NEYMAR JR</h3>
            <p className="text-sm text-gray-900">Atacante - Santos F.C.</p>
            <p className="text-sm text-gray-900">BRASIL</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-blue-950 via-blue-800 to-sky-500 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-black/50 border border-blue-300">
            <Image
              src="/viny.png"
              alt="Viny"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">VINY</h3>
            <p className="text-sm text-gray-900">Atacante - Real Madrid CF</p>
            <p className="text-sm text-gray-900">ESPANHA</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-blue-950 via-blue-800 to-sky-500 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-black/50 border border-blue-300">
            <Image
              src="/jogador3.png"
              alt="Jogador 3"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">MARQUINHOS</h3>
            <p className="text-sm text-gray-900">
              Zagueiro - Paris Saint-Germain
            </p>
            <p className="text-sm text-gray-900">FRANÇA</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-blue-950 via-blue-800 to-sky-500 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-black/50 border border-blue-300">
            <Image
              src="/jogador4.png"
              alt="Neymar"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">LUCAS PAQUETÁ</h3>
            <p className="text-sm text-gray-900">Meia Atacante - Flamengo</p>
            <p className="text-sm text-gray-900">BRASIL</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-blue-950 via-blue-800 to-sky-500 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-black/50 border border-blue-300">
            <Image
              src="/jogador5.png"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">POMBO</h3>
            <p className="text-sm text-gray-900">Atacante - Santos F.C.</p>
            <p className="text-sm text-gray-900">BRASIL</p>
          </div>
        </div>
      </section>
      <section className="w-full  flex flex-col items-center justify-center gap-6 mb-20 ">
        <div className="w-full  flex items-center justify-around  ">
          <div className="w-75 h-100 bg-linear-to-br from-green-900 to-green-400 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-gray-700">
            <Image
              src="/jogador6.png"
              alt="Neymar"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">RAFINHA</h3>
            <p className="text-sm text-gray-700">Atacante - FC Barcelona</p>
            <p className="text-sm text-gray-700">ESPANHA</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-green-900 to-green-400 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-gray-700">
            <Image
              src="/jogador7.png"
              alt="Viny"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">RODRYGO</h3>
            <p className="text-sm text-gray-700">Atacante - Real Madrid CF</p>
            <p className="text-sm text-gray-700">ESPANHA</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-green-900 to-green-400 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-gray-700">
            <Image
              src="/jogador8.png"
              alt="Jogador 3"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">JOÃO GOMES</h3>
            <p className="text-sm text-gray-700">
              Volante - Wolverhampton Wanderers FC
            </p>
            <p className="text-sm text-gray-700">INGLATERRA</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-green-900 to-green-400 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-gray-700">
            <Image
              src="/jogador9.png"
              alt="Neymar"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">GABRIEL JESUS</h3>
            <p className="text-sm text-gray-700">Atacante - Arsenal FC</p>
            <p className="text-sm text-gray-700">INGLATERRA</p>
          </div>
          <div className="w-75 h-100 bg-linear-to-br from-green-900 to-green-400 flex flex-col items-center justify-center gap-2 rounded-lg shadow-2xl shadow-gray-700">
            <Image
              src="/jogador10.png"
              width={200}
              height={200}
              className="rounded-xl border-4 border-yellow-400"
            />
            <h3 className="text-xl font-bold">BRUNO GUIMARÃES</h3>
            <p className="text-sm text-gray-700">
              Volante - Newcastle United FC
            </p>
            <p className="text-sm text-gray-700">INGLATERRA</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
