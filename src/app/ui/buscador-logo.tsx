import { mukta } from "@/app/ui/fonts";
import { RocketLaunchIcon } from "@heroicons/react/16/solid";

export default function BuscadorLogo() {
    return (
        <div className={`${mukta.className} flex flex-row items-center leading-none gap-2 text-white`}>
            <RocketLaunchIcon className="md:h-12 md:w-12 h-11 w-11 rotate-[-10deg]"/>
            <p className="md:text-[44px] text-[30px]">Rocket Research</p>
        </div>
    );
}