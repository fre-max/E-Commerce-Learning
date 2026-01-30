"use client";

import { useDocumentStore } from "./_Core/useDocumentStore";

/**
 * Composant de navigation par catégories pour mobile (Tabs horizontales).
 * S'affiche uniquement sur les écrans inférieurs à LG.
 */
export const MobileCategoryTabs = () => {
    const { categories, activeCategory, setActiveCategory } = useDocumentStore();

    return (
        <div className="lg:hidden w-full overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-2 min-w-max">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all border ${activeCategory === cat.id
                                ? "bg-blue-600 border-blue-600 text-white font-bold shadow-md shadow-blue-500/20"
                                : "bg-white border-slate-200 text-slate-600 font-medium hover:border-blue-200"
                            }`}
                    >
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-xs whitespace-nowrap">{cat.name}</span>
                        {cat.count > 0 && (
                            <span
                                className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${activeCategory === cat.id
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                    }`}
                            >
                                {cat.count}
                            </span>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};
