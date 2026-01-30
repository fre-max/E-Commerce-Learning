"use client";
import { AnimatedGradientText } from "@/components/ui/AnimeText";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";





export default function NotFound() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="text-center space-y-6 max-w-2xl mx-auto">
                {/* Large 404 Text with Gradient */}
                <AnimatedGradientText className="text-[150px] font-black leading-none  bg-clip-text text-transparent animate-pulse">
                    404
                </AnimatedGradientText>

                {/* Message */}
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Oups ! Page introuvable
                    </h2>
                    <p className="text-gray-500 text-lg max-w-md mx-auto">
                        Désolé, la page que vous recherchez semble avoir été déplacée, supprimée ou n'a jamais existé.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
                    <Link href="/">
                        <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 px-4">
                            <Home className="w-4 h-4" />
                            Retour à l'accueil
                        </Button>
                    </Link>

                    <Link href="javascript:history.back()">
                        <Button variant="outline" size="lg" className="gap-2 rounded-xl h-12 px-4">
                            <ArrowLeft className="w-4 h-4" />
                            Page précédente
                        </Button>
                    </Link>
                </div>
            </div>




            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
            </div>
        </div>
    );
}
