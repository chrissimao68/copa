import Image from "next/image";
import { Trophy } from "lucide-react";

export default async function Footer() {
  return (
    <footer className="bg-black text-white flex items-center h-20 w-full justify-around  ">
      <p className="text-sm text-gray-400">
        © 2026 Seleção Brasileira de Futebol. Todos os direitos reservados.
      </p>
      <p className="text-sm text-gray-400">Desenvolvido por [Christopher].</p>
    </footer>
  );
}
