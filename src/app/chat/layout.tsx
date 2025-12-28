import ChatsAntiguos from "@/app/ui/historial/historial";

export default function Layout(
    {children,}:Readonly<{children: React.ReactNode}>
) {
    return (
        <main className="flex flex-row overflow-hidden h-screen pl-10 md:pl-0">
            <ChatsAntiguos />
            {children}
        </main>
    );
}