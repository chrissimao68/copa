import Image from "next/image";
import { Trophy } from "lucide-react";

export  default async function Header() {
  return (
    <header className="bg-black text-white flex items-center w-full justify-around  ">
      <div className="flex items-center justify-center gap-3">
        <Image
          src="/logobrasil.jpg"
          alt="Logo"
          width={50}
          height={50}
          className="inline-block mr-2"
        />
        <div className="flex flex-col items-start ">
          <h1 className="text-3xl font-bold">BRASIL</h1>
          <p className="text-yellow-400">SELEÇÃO BRASILEIRA</p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-6">
        <a href="#" className="text-white hover:text-yellow-400">
          <span className="text-lg">INÍCIO</span>
        </a>
        <a href="#" className="text-white hover:text-yellow-400">
          <span className="text-lg">NOTÍCIAS</span>
        </a>
        <a href="#" className="text-white hover:text-yellow-400">
          <span className="text-lg">JOGADORES</span>
        </a>
        <a href="#" className="text-white hover:text-yellow-400">
          <span className="text-lg">HISTÓRIA</span>
        </a>
        <a href="#" className="text-white hover:text-yellow-400">
          <span className="text-lg">ELENCO</span>
        </a>
      </div>
      <button className="bg-linear-to-b from-yellow-400 to-yellow-600 text-green-700 hover:bg-yellow-500 w-60 h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
        <Trophy className=" text-green-700" />
        COPA 2026
      </button>
    </header>
  );
}
