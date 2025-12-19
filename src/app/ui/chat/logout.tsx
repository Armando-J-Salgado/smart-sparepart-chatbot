import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/16/solid";
import {forwardRef} from "react";

export const LogoutPanel = forwardRef<HTMLDivElement, object>(
    function LogoutPanel(_, ref) {
    return (
        <div
            ref={ref} 
            className="flex flex-col absolute right-10 top-17 bg-gray-200 border border-gray-300 rounded-lg w-40 h-11 justify-center item-center px-1"    
        >
            <form className="flex flex-row justify-start item-center hover:bg-gray-100 rounded-lg">
                <button type="submit" className="rounded-lg p-2 flex flex-row justify-center gap-2">
                    <ArrowRightStartOnRectangleIcon className="h-6 w-6 text-indigo-900 rounded-lg" /> Log out
                </button>
            </form>
        </div>
    );
})