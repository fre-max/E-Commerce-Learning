"use client"

import { cn } from "@/lib/utils/utils"
import React from "react"

/**
 * Interface pour les propriétés du composant TourShimmer
 */
interface TourShimmerProps {
    className?: string
    width?: string | number
    height?: string | number
}

/**
 * Composant de chargement avec effet de "révélation" utilisant le tracé de Tour.svg
 * La tour est initialement invisible et révélée par un balayage de lumière.
 */
const TourShimmer: React.FC<TourShimmerProps> = ({
    className,
    width = "100%",
    height = "auto"
}) => {
    return (
        <div
            className={cn("relative overflow-hidden flex items-center justify-center", className)}
            style={{ width, height }}
        >
            <svg
                viewBox="0 0 1084 993"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full max-w-full max-h-full"
            >
                <defs>
                    {/* Gradient de "lumière" qui révèle la tour */}
                    <linearGradient id="reveal-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="30%" stopColor="transparent" />
                        <stop offset="50%" stopColor="#202020">
                            <animate
                                attributeName="stop-color"
                                values="#404040; #000000; #404040"
                                dur="3s"
                                repeatCount="indefinite"
                            />
                        </stop>
                        <stop offset="70%" stopColor="transparent" />
                        <stop offset="100%" stopColor="transparent" />

                        {/* Animation du balayage Horizontal */}
                        <animateTransform
                            attributeName="gradientTransform"
                            type="translate"
                            from="-1.5"
                            to="1.5"
                            dur="3s"
                            repeatCount="indefinite"
                        />
                    </linearGradient>

                    {/* Masque utilisant les tracés de la tour */}
                    <mask id="tour-mask-reveal">
                        <g stroke="white" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M331 512.5H186.5l-19 62.5h19v38h-19l19 46.5h101s-30 76.5-101 158S1 935 1 935v57h330m0-479.5s45.43-51 65.5-126 16.5-163 16.5-163l-54.5-82H413m-82 371h65.5m16.5-371-16.5-30H503V60h-38.5c21-44.5 56-63 77.5-58M413 141.5c39.681 54.412 67.393 69.889 112 78.937M252 613v-38h79v38m89 0v-38m79 0v38m43-100.5h-17m17-289c-5.949-.965-11.598-1.967-17-3.063m0 0V512.5m0 0h-46m-82.5 0c16.302-20.919 24.877-34.708 38-64l44.5 33v31m-82.5 0H479" />
                            <path d="M330.855 992C315.869 849.746 502.308 721.634 542 729.33M255 938h-95v-42c89.623-75.818 129.566-126.066 181-230.5h95V713s-48.5 32.5-101.5 98.5S254.428 939.097 255 938ZM186 613h355.479M186 575h356M753 512.295h144.5l19 62.5h-19v38h19l-19 46.5h-101s30 76.5 101 158 185.5 117.5 185.5 117.5v57H753m0-479.5s-45.43-51-65.5-126S671 223.294 671 223.294l54.5-82H671m82 371.001h-65.5M671 141.294l16.5-30H581v-51.5h38.5c-21-44.5-56-63-77.5-58m129 139.5c-39.681 54.413-67.393 69.89-112 78.938m273 392.563v-38h-79v38m-89 0v-38m-79 0v38m-43-100.5h17m-17-289.001c5.949-.964 11.598-1.966 17-3.062m0 0v292.063m0 0h46m82.5 0c-16.302-20.919-24.877-34.708-38-64l-44.5 33v31m82.5 0H605" />
                            <path d="M753.145 991.795C768.131 849.541 581.692 721.429 542 729.125M829 937.795h95v-42c-89.623-75.818-129.566-126.067-181-230.5h-95v47.5s48.5 32.5 101.5 98.5 80.072 127.597 79.5 126.5ZM898 612.795H542.521m355.479-38H542" />
                        </g>
                    </mask>
                </defs>

                {/* Tracés de fond (très faible opacité pour suggérer la forme) */}
                <g stroke="#f0f0f0" strokeWidth="4" fill="none" opacity="0" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M331 512.5H186.5l-19 62.5h19v38h-19l19 46.5h101s-30 76.5-101 158S1 935 1 935v57h330m0-479.5s45.43-51 65.5-126 16.5-163 16.5-163l-54.5-82H413m-82 371h65.5m16.5-371-16.5-30H503V60h-38.5c21-44.5 56-63 77.5-58M413 141.5c39.681 54.412 67.393 69.889 112 78.937M252 613v-38h79v38m89 0v-38m79 0v38m43-100.5h-17m17-289c-5.949-.965-11.598-1.967-17-3.063m0 0V512.5m0 0h-46m-82.5 0c16.302-20.919 24.877-34.708 38-64l44.5 33v31m-82.5 0H479" />
                    <path d="M330.855 992C315.869 849.746 502.308 721.634 542 729.33M255 938h-95v-42c89.623-75.818 129.566-126.066 181-230.5h95V713s-48.5 32.5-101.5 98.5S254.428 939.097 255 938ZM186 613h355.479M186 575h356M753 512.295h144.5l19 62.5h-19v38h19l-19 46.5h-101s30 76.5 101 158 185.5 117.5 185.5 117.5v57H753m0-479.5s-45.43-51-65.5-126S671 223.294 671 223.294l54.5-82H671m82 371.001h-65.5M671 141.294l16.5-30H581v-51.5h38.5c-21-44.5-56-63-77.5-58m129 139.5c-39.681 54.413-67.393 69.89-112 78.938m273 392.563v-38h-79v38m-89 0v-38m-79 0v38m-43-100.5h17m-17-289.001c5.949-.964 11.598-1.966 17-3.062m0 0v292.063m0 0h46m82.5 0c-16.302-20.919-24.877-34.708-38-64l-44.5 33v31m82.5 0H605" />
                    <path d="M753.145 991.795C768.131 849.541 581.692 721.429 542 729.125M829 937.795h95v-42c-89.623-75.818-129.566-126.067-181-230.5h-95v47.5s48.5 32.5 101.5 98.5 80.072 127.597 79.5 126.5ZM898 612.795H542.521m355.479-38H542" />
                </g>

                {/* Rectangle portant le gradient reveal, masqué */}
                <rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    fill="url(#reveal-gradient)"
                    mask="url(#tour-mask-reveal)"
                    opacity="0.2"
                />
            </svg>
        </div>
    )
}

export default TourShimmer
