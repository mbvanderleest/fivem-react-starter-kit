import { useState } from "react";

import { useNuiEvent } from "../utils/useNuiEvent";
import { fetchNui } from "../utils/fetchNui";


export default function KitReady() {
    const [isOpen, setIsOpen] = useState(false)

    useNuiEvent('open', () => {
        setIsOpen(true)
    })

    useNuiEvent('close', () => {
        setIsOpen(false)
    })

    const handleClose = async () => {
        await fetchNui("CloseUI");
        setIsOpen(false);
    };

	return (
		<div className="flex items-center justify-center h-screen" hidden={!isOpen} id="kit-ready">
			<div className="h-64 flex items-center justify-center bg-[#1e293b] w-1/3 rounded-lg">
				<div className="text-center w-full">
					<h1 className="text-4xl font-bold text-white mb-4">
						FiveM React NUI
					</h1>
					<p className="text-gray-300 text-lg">
						Your starter kit is ready!
					</p>
					<button className="bg-[#64748b] text-white px-4 py-1.5 rounded-md mt-3" onClick={handleClose}>
						Close UI
					</button>
				</div>
			</div>
		</div>
	);
}