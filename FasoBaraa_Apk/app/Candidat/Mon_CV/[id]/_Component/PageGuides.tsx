"use client";

/**
 * Affiche des lignes horizontales pour indiquer où les pages A4 se coupent.
 * Une page A4 à 96 DPI fait environ 1122.5 pixels.
 */
export const PageGuides = () => {
    return (
        <div className="absolute inset-0 pointer-events-none select-none z-10 overflow-hidden print:hidden">
            {/* Ligne pour la fin de la page 1 */}
            <div
                className="absolute w-full border-b-2 border-dashed border-gray-300 flex justify-center"
                style={{ top: "297mm" }}
            >
                <span className="bg-gray-100 text-[10px] text-gray-400 px-2 py-0.5 rounded-full -mt-2.5 font-bold uppercase tracking-widest">
                    Fin de Page 1
                </span>
            </div>

            {/* Ligne pour la fin de la page 2 */}
            <div
                className="absolute w-full border-b-2 border-dashed border-gray-300 flex justify-center"
                style={{ top: "594mm" }}
            >
                <span className="bg-gray-100 text-[10px] text-gray-400 px-2 py-0.5 rounded-full -mt-2.5 font-bold uppercase tracking-widest">
                    Fin de Page 2
                </span>
            </div>

            {/* Ligne pour la fin de la page 3 */}
            <div
                className="absolute w-full border-b-2 border-dashed border-gray-300 flex justify-center"
                style={{ top: "891mm" }}
            >
                <span className="bg-gray-100 text-[10px] text-gray-400 px-2 py-0.5 rounded-full -mt-2.5 font-bold uppercase tracking-widest">
                    Fin de Page 3
                </span>
            </div>
        </div>
    );
};
