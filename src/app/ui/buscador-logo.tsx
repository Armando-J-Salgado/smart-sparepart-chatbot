import { mukta } from "@/app/ui/fonts";
import { RocketLaunchIcon } from "@heroicons/react/16/solid";

export default function BuscadorLogo() {
    return (
        <div className={`${mukta.className} flex flex-row items-center leading-none gap-2 text-white`}>
            <RocketLaunchIcon className="h-12 w-12 rotate-[-10deg]"/>
            <p className="text-[44px]">Rocket Research</p>
        </div>
    );
}