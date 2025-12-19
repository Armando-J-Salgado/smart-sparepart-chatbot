import { PencilSquareIcon, EllipsisHorizontalIcon } from "@heroicons/react/16/solid";

export function NuevoChat({nombreClase}:{nombreClase: string}) {
    // TODO: Incorporar lógica para cargar un nuevo chat
    return (
        <form className={`${nombreClase} flex flex-row justify-center items-center`}>
            <button type="submit" className="rounded-lg p-2 hover:bg-gray-200 flex flex-row justify-start items-center gap-1">
                <PencilSquareIcon className="w-7 h-7 text-indigo-900"/> <span>Nuevo chat</span> 
            </button>
        </form>
    );
}

export function ChatAntiguo({id, text, className}:{id:string, text:string, className:string}) {
    // TODO: Incorporar lógica para cargar un chat antiguo al hacer clic
    const textoBoton = text.length <= 20 ? text : `${text.substring(0, 20).trim()}...`;
    return (
        <form className={`${className} flex flex-col justify-stretch`}>
            <button type="submit" className="rounded-lg p-2 hover:bg-gray-200 flex flex-row justify-between">
                <span className="text-black pl-3"> {textoBoton} </span> <EllipsisHorizontalIcon className="icon w-5 h-5 text-gray-500 pr-1 hidden"/>
            </button>
        </form>
    );
}