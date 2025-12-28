import '@/app/ui/css/menu.css';
import { Bars3Icon } from '@heroicons/react/16/solid';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { NuevoChat, ChatAntiguo } from '@/app/ui/historial/buttons';
import {mukta} from '@/app/ui/fonts';

export default async function ChatsAntiguos() {
    // Aquí deberá ir una acción para acceder a la db
    // Mientras se usarán datos falsos

    const chats = [
        {
            id: '1',
            interacciones: [
                {
                    emisor: 'user',
                    contenido: 'Puedes ayudarme con la siguiente tarea...'
                }, 
                {
                    emisor: 'model',
                    contenido: 'Con gusto, tu solicitud debe...'
                },
                {
                    emisor: 'user',
                    contenido: 'Excelente, gracias'
                },
                {
                    emisor: 'model',
                    contenido: 'Perfecto, quieres que te ayude también con...'
                }
            ]
        },
        {
            id: '2',
            interacciones: [
                {
                    emisor: 'user',
                    contenido: 'Necesito hacer la siguiente tarea...'
                }, 
                {
                    emisor: 'model',
                    contenido: 'Con gusto, tu solicitud debe...'
                },
                {
                    emisor: 'user',
                    contenido: 'Excelente, gracias'
                },
                {
                    emisor: 'model',
                    contenido: 'Perfecto, quieres que te ayude también con...'
                }
            ]
        },
        {
            id: '3',
            interacciones: [
                {
                    emisor: 'user',
                    contenido: 'Genera una respuesta a la siguiente tarea...'
                }, 
                {
                    emisor: 'model',
                    contenido: 'Con gusto, tu solicitud debe...'
                },
                {
                    emisor: 'user',
                    contenido: 'Excelente, gracias'
                },
                {
                    emisor: 'model',
                    contenido: 'Perfecto, quieres que te ayude también con...'
                }
            ]
        }
    ];

    return (
        <div className="idContainer pt-5 md:pt-0 md:flex flex-col h-screen justify-start p-2 bg-blue-50 border-r-solid border-r-2 border-r-gray-200 px-2">
            {/* Primero va la sección del boton */}
            <input type="checkbox" name="checkboxMenu" id="idCheckboxMenu" className='checkMenu'/>
            <label htmlFor="idCheckboxMenu" className='checkMenuLabel mt-2'>
                <Bars3Icon className='text-indigo-900 w-7 h-7 place-self-center hover:bg-gray-200' id="iconoAbrirMenu"/>
                <XMarkIcon className='text-indigo-900 w-7 h-7 place-self-end hover:bg-gray-200' id="iconoCerrarMenu"/>
            </label>
            <section className='flex flex-col justify-start mt-3 overflow-hidden'>
                <div className='flex flex-col justify-center align-center p-2'>
                    <NuevoChat nombreClase={"btnNuevoChat"}/>
                </div>
                <div className='flex flex-col mt-1 justify-start historial'>
                    <h2 className={`${mukta.className} antialised text-[18px] px-5 text-indigo-900`}>Tus chats</h2>
                </div>
                <div className='flex flex-col justify-start items-center historial'>
                    {
                        chats.map((chat) => {
                            return (
                                <ChatAntiguo key={chat.id} id={chat.id} text={chat.interacciones[0].contenido} className={"chatAntiguo"} />
                            );
                        })}
                </div>
            </section>
        </div>
    );
}