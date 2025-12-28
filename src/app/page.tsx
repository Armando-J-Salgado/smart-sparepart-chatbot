import { Metadata } from "next";
import BuscadorLogo from "@/app/ui/buscador-logo";
import { Cog6ToothIcon } from "@heroicons/react/16/solid";
import { ChevronDoubleRightIcon } from "@heroicons/react/20/solid";
import {work} from '@/app/ui/fonts';
import Link from "next/link";
import {mukta} from '@/app/ui/fonts';
import Image from 'next/image';


export const metadata: Metadata = {
  title: "Inicio | Buscador de Repuestos",
  description: "Accede al agente con IA que te permite encontrar repuestos, códigos y equivalentes en poco tiempo."
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-indigo-900 p-4 md:h-45">
        <BuscadorLogo/>
      </div>
      <div className="mt-4 flex grow flex-col gap-1 lg:flex-row">
        <div className="flex flex-col justify-center gap-5 rounded-lg bg-blue-50 px-6 py-10 lg:w-3/5 lg:px-20">
          <Cog6ToothIcon className="w-20 h-20 text-indigo-900"/>
          <p className={`text-xl text-gray-800 md:text-3xl md:leading-normal ${work.className} antialised font-light`}>
            <strong className={`${mukta.className} antialised font-semibold text-[35px]`}>Bienvenido a Rocket Research</strong><br/>Este es el buscador con IA más avanzado para 
            encontrar las partes y repuestos de tu automóvil.
          </p>
          <Link
            href="/login"
            className="flex items-center gap-2 self-start rounded-lg bg-green-300 px-6 py-3 text-sm font-medium text-indigo-900 transition-colors hover:bg-indigo-900 hover:text-green-300 md:text-base"
            >
              <span className="font-medium text-[20px]">Iniciar sesión</span> <ChevronDoubleRightIcon className="w-6 md:w-6" />
          </Link>
        </div>
        {/* Aquí ira la imagen */}
        <div className="flex items-center justify-center py-3 lg:py-0 lg:w-2/5 lg:px-5 justify-self-strecth">
          <Image 
            src = "/landing/repuestos.jpg"
            width={600}
            height={500}
            className="block rounded-lg"
            alt="Imagen representativa de repuestos que se pueden buscar en la aplicación web"
          />
        </div>
      </div>
    </main>
  );
}
