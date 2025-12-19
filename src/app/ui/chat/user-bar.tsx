'use client';
import {useState, useRef, useEffect} from "react";
import { UserIcon } from "@heroicons/react/16/solid";
import { LogoutPanel } from "@/app/ui/chat/logout";

/**
 * Renders a user bar component with a dropdown logout panel.
 * 
 * Displays the current user's name and a user icon button that toggles a logout panel.
 * The panel closes automatically when clicking outside of it.
 * 
 * @component
 * @returns {JSX.Element} A user bar with logout functionality
 * 
 * @example
 * // Basic usage
 * <BarraDeUsuario />
 * 
 * @remarks
 * - Uses a ref to detect clicks outside the panel for closing behavior
 * - The username is currently hardcoded and should be replaced with dynamic data
 * - Includes event listener cleanup on component unmount
 */

export function BarraDeUsuario () {
    const userName = "Armando Salgado";
    const [open, setOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);

    }, []);

    return (
        <div className="flex flex-row mt-4 px-4 justify-end items-center rounded-lg h-10 gap-2 place-self-end">
            <button id="idBtnLogout" className="flex flex-row gap-2 rounded-lg py-3 px-2 hover:bg-gray-100 cursor-pointer" onClick={() => setOpen(!open)}>
                <UserIcon className="w-6 h-6 text-gray-700 rounded-lg" /> {userName}
            </button>

            {open && <LogoutPanel ref={panelRef}/>}            
        </div>
    );
}