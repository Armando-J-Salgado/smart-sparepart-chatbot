import ChatsAntiguos from "@/app/ui/historial/historial";
import { BarraDeUsuario } from "@/app/ui/chat/user-bar";
import Panel from '@/app/ui/chat/panel';

export default function Page() {
    return (
        // TODO: MOVER A LAYOUT CHATS ANTIGUOS Y PANEL, LAS PÁGINAS DE CADA CHAT SON CON UN ID ESPECIFICO
        <main className="flex flex-row overflow-hidden h-screen">
            <ChatsAntiguos />
            <div className="h-full flex flex-col gap-1 overflow-y-scroll overflow-x-hidden px-3 w-full items-center justify-start">
                <BarraDeUsuario />
                <Panel />
            </div>
        </main>
    );
}