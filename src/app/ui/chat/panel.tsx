'use client'
import { useEffect, useState } from "react";
import { useRef } from "react";
import {mukta} from '@/app/ui/fonts';
import { PaperAirplaneIcon } from "@heroicons/react/16/solid";
import { ChevronUpIcon } from "@heroicons/react/20/solid";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Make, fetchMakes } from "@/app/lib/filters/fetchMakes";

export default function Panel() {
    
    // ESTADO PARA MOSTRAR OCULTAR INTERACCIONES
    const [estado, setEstado] = useState('nuevo');

    // ESTADOS PARA CONTROLAR EL TAMAÑO DEL TEXT AREA
    const [value, setValue] = useState('');
    const [stacked, setStacked] = useState(false);
    const ref = useRef<HTMLTextAreaElement>(null);

    const autosizeAndDetectRows = () => {
        const el = ref.current;
        if (!el) return;

        // Resetear la altura para recalcular correctamente el scrollHeight
        el.style.height = 'auto';
        
        if (typeof window === 'undefined') return;

        const computed = window.getComputedStyle(el);
        const fontSize = parseFloat(computed.fontSize || '16');
        let lineHeight = parseFloat(computed.lineHeight);
        if (Number.isNaN(lineHeight) || computed.lineHeight === 'normal') {
            lineHeight = fontSize * 1.2;
        }

        //Comparación alturas
        // const computed = window.getComputedStyle(el);
        // const lineHeight = parseFloat(computed.lineHeight || '20');
        const paddingY = 
            parseFloat(computed.paddingTop || '0') +
            parseFloat(computed.paddingBottom || '0');
        const borderY = 
            parseFloat(computed.borderTopWidth || '0') +
            parseFloat(computed.borderBottomWidth || '0');
        
        const maxLines = 10;
        const maxContentHeight = lineHeight * maxLines;
        const fullMaxHeight = maxContentHeight + paddingY + borderY;

        const idealHeight = el.scrollHeight;

        const newHeight = Math.min(idealHeight, fullMaxHeight);

        // Ajustar a la altura del contenido
        el.style.height = `${newHeight}px`;

        el.style.overflowY = idealHeight > fullMaxHeight ? 'auto' : 'hidden';

        const visibleContentHeight = newHeight - paddingY - borderY;
        const visibleLines = visibleContentHeight / lineHeight;

        const isMultiline = visibleLines >= 2;
        setStacked(isMultiline);
    };

    const handleInput = () => {
        autosizeAndDetectRows();
    };

    useEffect(() => {
        autosizeAndDetectRows();
        const onResize = () => autosizeAndDetectRows();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [value]);

    // ESTADO PARA CONTROLAR VISIBILIDAD DE SELECTS
    const [visible, setVisible] = useState(true);

    const toggleVisibility = () => {
        setVisible(!visible);
    };

    // ESTADO PARA CONTROLAR LAS OPCIONES DEL SELECT
    const [makes, setMakes] = useState<Make[]>([]);
    const [currentMake, setCurrentMake] = useState("");

    useEffect(() => {
        fetchMakes()
        .then((makes) => setMakes(makes))
        .catch((err) => console.error(err));
        console.log("Esto se ha ejecutado")
    }, []);

    return (
        <div className="flex flex-col h-auto w-full items-center justify-center pl-5 md:pl-0">
            {estado === 'nuevo' ? (
                <h1 className={`${mukta.className} text-[25px] md:text-[35px] font-medium text-center`}>¿Qué repuesto estas buscando?</h1>
            ) : (
                <section>
                    {/* Aquí se cargarán las conversaciones */}
                </section>
            )}

            <div className="bg-blue-50 mt-3 flex flex-col items-stretch justify-center border border-gray-300 rounded-lg w-10/12">
                <form aria-labelledby="form-error bg-transparent justify-self-stretch">
                    {/* TODO: 
                    2. INTRODUCIR LAS ACCIONES QUE PERMITAN CARGAR OPTIONS A PARTIR DE UNA API, CORREGIR CAMPOS SEGÚN SEA NECESARIO
                    3. INTRODUCIR UNA ACCIÓN POST PARA EL SUBMIT DEL FORMS
                    4. AGREGAR EL MANEJO DE ERRORES 
                    */}
                    {/* Ocultar campos */}
                    <div className="flex flex-row justify-end rounded-md pt-4 pr-4 md:pt-6 md:pr-6 bg-transparent justify-self-stretch">
                        <input 
                        type="checkbox" 
                        id="idCheckboxHide" 
                        className="hidden"
                        onClick={toggleVisibility} 
                        />
                        <label htmlFor="idCheckboxHide" className="m-1">
                            <ChevronUpIcon className={`${visible ? 'hidden' : 'block mb-2'} text-indigo-900 w-7 h-7 place-self-center hover:bg-gray-200 hover:text-green-500 cursor-pointer rounded-md transition duration-700`} />
                            <ChevronDownIcon className={`${visible ? 'block':'hidden'} text-indigo-900 w-7 h-7 place-self-center hover:bg-gray-200 hover:text-green-500 cursor-pointer rounded-md transition duration-1000`} />
                        </label>
                    </div>

                    {/* FILTROS */}
                    <div className={`${visible ? 'block' : 'hidden'} flex flex-col md:flex-row gap-4 rounded-md bg-transparent p-4 md:p-6 justify-self-stretch transition duration-500`}>
                        
                        <div className="flex flex-col bg-gray-50 h-15 w-full md:flex-grow-1 px-2 rounded-lg justify-center items-center">
                        <label className="relative block cursor-pointer w-full">
                            <select 
                                name="marca"
                                id="idSelectMarca"
                                className="peer w-full bg-transparent rounded-md border border-gray-300 pl-2 pr-6 pt-4 pb-2 text-sm focus:outline-none focus:border-indigo-800"
                                value={currentMake}
                                onChange={(e) => setCurrentMake(e.target.value)}
                                aria-describedby="marca-error"
                                >
                                    <option value="">
                                        Selecciona una marca
                                    </option>
                                    {makes.map((make) => (
                                        <option key={make.value} value={make.value}>
                                            {make.label}
                                        </option>
                                    ))}
                                </select>
                                <span
                                    className="absolute left-2 top-2 text-gray-500 text-sm transition-all peer-focus:text-xs peer-focus:-top-1 peer-focus:text-indigo-800 peer-not-placeholder-shown: text-xs peer-not-placeholder-shown:-top-1 bg-gray-50 px-1"
                                >
                                    Marca
                                </span>
                        </label>
                    </div>
                        {/* Aquí ira el mensaje de error */}
                        
                        {/* Modelo */}
                        <div className="flex flex-col bg-gray-50 h-15 w-full md:flex-grow-2 px-2 rounded-lg justify-center items-center">
                            <label className="relative block cursor-pointer w-full">
                                <select 
                                    name="modelo"
                                    id="idSelectModelo"
                                    className="peer w-full bg-transparent rounded-md border border-gray-300 pl-2 pr-6 pt-4 pb-2 text-sm focus:outline-none focus:border-indigo-800"
                                    defaultValue=""
                                    aria-describedby="modelo-error"
                                    >
                                        <option value="" disabled>
                                            Selecciona un modelo
                                        </option>
                                        {/* Aquí irá la lógica para extraer las marcas disponibles */}
                                    </select>
                                    <span
                                        className="absolute left-2 top-2 text-gray-500 text-sm transition-all peer-focus:text-xs peer-focus:-top-1 peer-focus:text-indigo-800 peer-not-placeholder-shown: text-xs peer-not-placeholder-shown:-top-1 bg-gray-50 px-1"
                                    >
                                        Modelo
                                    </span>
                            </label>
                        </div>

                        {/* Año */}
                        <div className="flex flex-col bg-gray-50 h-15 w-full md:flex-grow-0 px-2 rounded-lg justify-center items-center">
                            <label className="relative block cursor-pointer w-full">
                                <select 
                                    name="anyo"
                                    id="idSelectAnyo"
                                    className="peer w-full bg-transparent rounded-md border border-gray-300 pl-2 pr-6 pt-4 pb-2 text-sm focus:outline-none focus:border-indigo-800"
                                    defaultValue=""
                                    aria-describedby="anyo-error"
                                    >
                                        <option value="" disabled>
                                            Selecciona un año
                                        </option>
                                        {/* Aquí irá la lógica para extraer las marcas disponibles */}
                                    </select>
                                    <span
                                        className="absolute left-2 top-2 text-gray-500 text-sm transition-all peer-focus:text-xs peer-focus:-top-1 peer-focus:text-indigo-800 peer-not-placeholder-shown: text-xs peer-not-placeholder-shown:-top-1 bg-gray-50 px-1"
                                    >
                                        Año
                                    </span>
                            </label>
                        </div>

                        {/* Motor */}
                        <div className="flex flex-col bg-gray-50 h-15 w-full md:flex-grow-2 px-2 rounded-lg justify-center items-center">
                            <label className="relative block cursor-pointer w-full">
                                <select 
                                    name="motor"
                                    id="idSelectMotor"
                                    className="peer w-full bg-transparent rounded-md border border-gray-300 pl-2 pr-6 pt-4 pb-2 text-sm focus:outline-none focus:border-indigo-800"
                                    defaultValue=""
                                    aria-describedby="motor-error"
                                    >
                                        <option value="" disabled>
                                            Selecciona un motor
                                        </option>
                                        {/* Aquí irá la lógica para extraer las marcas disponibles */}
                                    </select>
                                    <span
                                        className="absolute left-2 top-2 text-gray-500 text-sm transition-all peer-focus:text-xs peer-focus:-top-1 peer-focus:text-indigo-800 peer-not-placeholder-shown: text-xs peer-not-placeholder-shown:-top-1 bg-gray-50 px-1"
                                    >
                                        Motor
                                    </span>
                            </label>
                        </div>
                    </div>

                    {/* Query */}
                    <div className="flex flex-col md:flex-row gap-4 rounded-md bg-transparent px-4 pb-4 md:px-6">
                        <div className={`flex ${stacked ? 'flex-col gap-2 items-end' : 'flex-row gap-4 items-center justify-space-between'} bg-gray-50 w-full md:flex-grow-1 px-2 py-1 rounded-lg`}>
                            <textarea
                                ref = {ref}
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                name="query"
                                id="idTxtQuery"
                                placeholder="Describe lo que quieres buscar..."
                                rows={1}
                                onInput={handleInput}
                                className="leading-5 rounded-lg w-full min-w-0 bg-transparent pl-2 py-3 text-sm focus:outline-none resize-none overflow-hidden"
                                 />
                            <button type="button" className="rounded-full hover:bg-indigo-900 transition duration-200 bg-green-500 p-2">
                                <PaperAirplaneIcon className="rounded-full text-white w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}