import { BarraDeUsuario } from "@/app/ui/chat/user-bar";
import Panel from '@/app/ui/chat/panel';

export default function Page() {
    return (
        // TODO: LAS PÁGINAS DE CADA CHAT SON CON UN ID ESPECIFICO
        <div className="h-full flex flex-col gap-1 overflow-y-scroll overflow-x-hidden px-3 w-full items-center justify-start">
            <BarraDeUsuario />
            <Panel />
        </div>
    );
}