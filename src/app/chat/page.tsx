import ChatsAntiguos from "@/app/ui/historial/historial";
import { BarraDeUsuario } from "@/app/ui/chat/user-bar";

export default function Page() {
    return (
        <main className="flex flex-row overflow-hidden h-screen">
            <ChatsAntiguos />
            <BarraDeUsuario />
        </main>
    );
}