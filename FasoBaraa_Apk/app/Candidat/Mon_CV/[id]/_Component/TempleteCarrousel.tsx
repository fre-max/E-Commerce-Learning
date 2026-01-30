import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { clearInterval } from "timers";
import { CVTemplate } from "../../_Mon_CV/_Core/Constant";

export const TempleteCarrousel = ({ templates }: { templates: CVTemplate[] }) => (
    <section>
        {/* Template carousel section */}
        <div className=" p-2 rounded-lg h-full flex flex-wrap gap-6 items-center justify-center relative">
            <div
                className="items-center justify-center relative flex"
                style={{ maxWidth: "1456px" }}
            >
                <CircularTestimonials
                    TemplateTabs={templates}
                    autoplay={false}
                    colors={{
                        name: "#0a0a0a",
                        designation: "#454545",
                        testimony: "#171717",
                        arrowBackground: "#141414",
                        arrowForeground: "#f1f1f7",
                        arrowHoverBackground: "#00A6FB",
                    }}
                    fontSizes={{
                        name: "28px",
                        designation: "20px",
                        quote: "20px",
                    }}
                />
            </div>
        </div>
    </section>
);

interface Colors {
    name?: string;
    designation?: string;
    testimony?: string;
    arrowBackground?: string;
    arrowForeground?: string;
    arrowHoverBackground?: string;
}
interface FontSizes {
    name?: string;
    designation?: string;
    quote?: string;
}
interface CircularTestimonialsProps {
    TemplateTabs: CVTemplate[];
    autoplay?: boolean;
    colors?: Colors;
    fontSizes?: FontSizes;
    currentTemplate?: number;
}

function calculateGap(width: number) {
    const minWidth = 1024;
    const maxWidth = 1456;
    const minGap = 60;
    const maxGap = 86;
    if (width <= minWidth) return minGap;
    if (width >= maxWidth)
        return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
    return (
        minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth))
    );
}

export const CircularTestimonials = ({
    TemplateTabs,
    autoplay = true,
    colors = {},
    fontSizes = {},
}: CircularTestimonialsProps) => {
    const { setCarouselselectedTemplate } = useApplicationStore();
    // Color & font config
    const colorName = colors.name ?? "#000";
    const colorDesignation = colors.designation ?? "#6b7280";
    const colorTestimony = colors.testimony ?? "#4b5563";
    const colorArrowBg = colors.arrowBackground ?? "#141414";
    const colorArrowFg = colors.arrowForeground ?? "#f1f1f7";
    const colorArrowHoverBg = colors.arrowHoverBackground ?? "#00a6fb";
    const fontSizeName = fontSizes.name ?? "1.5rem";
    const fontSizeDesignation = fontSizes.designation ?? "0.925rem";
    const fontSizeQuote = fontSizes.quote ?? "1.125rem";

    // State
    const [activeIndex, setActiveIndex] = useState(0);
    const [hoverPrev, setHoverPrev] = useState(false);
    const [hoverNext, setHoverNext] = useState(false);
    const [containerWidth, setContainerWidth] = useState(1200);


    const imageContainerRef = useRef<HTMLDivElement>(null);
    const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

    // Use actual templates instead of hardcoded testimonials
    const templatesLength = useMemo(() => TemplateTabs.length, [TemplateTabs]);
    const activeTemplate = useMemo(
        () => TemplateTabs[activeIndex],
        [activeIndex, TemplateTabs]
    );

    // Responsive gap calculation
    useEffect(() => {
        function handleResize() {
            if (imageContainerRef.current) {
                setContainerWidth(imageContainerRef.current.offsetWidth);
            }
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Autoplay
    useEffect(() => {
        if (autoplay) {
            autoplayIntervalRef.current = setInterval(() => {
                setActiveIndex((prev) => {
                    const newIndex = (prev + 1) % templatesLength;
                    setCarouselselectedTemplate(newIndex);
                    return newIndex;
                });
            }, 5000);
        }
        return () => {
            if (autoplayIntervalRef.current)
                clearInterval(autoplayIntervalRef.current);
        };
    }, [autoplay, templatesLength, setCarouselselectedTemplate]);

    // Keyboard navigation
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
        // eslint-disable-next-line
    }, [activeIndex, templatesLength]);

    // Navigation handlers
    const handleNext = useCallback(() => {
        const newIndex = (activeIndex + 1) % templatesLength;
        setActiveIndex(newIndex);
        setCarouselselectedTemplate(newIndex);
        if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    }, [activeIndex, templatesLength, setCarouselselectedTemplate]);

    const handlePrev = useCallback(() => {
        const newIndex = (activeIndex - 1 + templatesLength) % templatesLength;
        setActiveIndex(newIndex);
        setCarouselselectedTemplate(newIndex);
        if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    }, [activeIndex, templatesLength, setCarouselselectedTemplate]);

    // Compute transforms for each image (always show 3: left, center, right)
    function getImageStyle(index: number): React.CSSProperties {
        const gap = calculateGap(containerWidth);
        const maxStickUp = gap * 0.8;
        const offset =
            (index - activeIndex + templatesLength) % templatesLength;
        // const zIndex = templatesLength - Math.abs(offset);
        const isActive = index === activeIndex;
        const isLeft =
            (activeIndex - 1 + templatesLength) % templatesLength === index;
        const isRight = (activeIndex + 1) % templatesLength === index;
        if (isActive) {
            return {
                zIndex: 3,
                opacity: 1,
                pointerEvents: "auto",
                transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
                transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
            };
        }
        if (isLeft) {
            return {
                zIndex: 2,
                opacity: 1,
                pointerEvents: "auto",
                transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
                transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
            };
        }
        if (isRight) {
            return {
                zIndex: 2,
                opacity: 1,
                pointerEvents: "auto",
                transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
                transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
            };
        }
        // Hide all other images
        return {
            zIndex: 1,
            opacity: 0,
            pointerEvents: "none",
            transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
        };
    }

    // Framer Motion variants for quote
    const quoteVariants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
    };

    return (
        <div className="testimonial-container">
            <div className="testimonial-grid">
                {/* Images */}
                <div className="image-container" ref={imageContainerRef}>
                    {TemplateTabs.map((template, index) => (
                        <img
                            key={template.id}
                            src={template.src}
                            alt={template.name}
                            className="testimonial-image"
                            data-index={index}
                            style={getImageStyle(index)}
                        />
                    ))}
                </div>
                {/* Content */}
                <div className="testimonial-content">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            variants={quoteVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                            <h3
                                className="name"
                                style={{ color: colorName, fontSize: fontSizeName }}
                            >
                                {activeTemplate.name}
                            </h3>
                            <p
                                className="designation"
                                style={{
                                    color: colorDesignation,
                                    fontSize: fontSizeDesignation,
                                }}
                            >
                                {activeTemplate.description}
                            </p>

                            <div className="mt-2 arrow-buttons">
                                <button
                                    type="button"
                                    className="arrow-button prev-button"
                                    onClick={handlePrev}
                                    style={{
                                        backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                                    }}
                                    onMouseEnter={() => setHoverPrev(true)}
                                    onMouseLeave={() => setHoverPrev(false)}
                                    aria-label="Previous template"
                                >
                                    <ArrowLeft size={28} color={colorArrowFg} />
                                </button>
                                <button
                                    type="button"
                                    className="arrow-button next-button"
                                    onClick={handleNext}
                                    style={{
                                        backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                                    }}
                                    onMouseEnter={() => setHoverNext(true)}
                                    onMouseLeave={() => setHoverNext(false)}
                                    aria-label="Next template"
                                >
                                    <ArrowRight size={28} color={colorArrowFg} />
                                </button>
                            </div>

                            <motion.p
                                className="quote"
                                style={{ color: colorTestimony, fontSize: fontSizeQuote }}
                            >
                                {activeTemplate.preview}
                            </motion.p>
                        </motion.div>
                    </AnimatePresence>

                </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center items-center gap-2 mt-6">
                {TemplateTabs.map((_, index) => (
                    <button
                        type="button"
                        key={index}
                        onClick={() => {
                            setActiveIndex(index);
                            setCarouselselectedTemplate(index);
                            if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
                        }}
                        className={`transition-all duration-300 rounded-full ${index === activeIndex
                            ? 'w-8 h-3 bg-purple-600'
                            : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                            }`}
                        aria-label={`Go to template ${index + 1}`}
                    />
                ))}
            </div>

            <style jsx>{`
        .testimonial-container {
          width: 100%;
          max-width: 48rem;
          padding: 1.5rem;
        }
        .testimonial-grid {
          display: grid;
          gap: 3rem;
        }
        .image-container {
          position: relative;
          width: 100%;
          height: 24rem;
          perspective: 1000px;
        }
        .testimonial-image {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1.5rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .testimonial-image:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 40px rgba(124, 58, 237, 0.3);
          filter: brightness(1.1);
        }
        .testimonial-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .name {
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        .designation {
          margin-bottom: 2rem;
        }
        .quote {
          line-height: 1.75;
        }
        .arrow-buttons {
          display: flex;
          gap: 1.5rem;
          padding-top: 3rem;
        }
        .arrow-button {
          width: 2.7rem;
          height: 2.7rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.3s;
          border: none;
        }
        .word {
          display: inline-block;
        }
        @media (min-width: 768px) {
          .testimonial-grid {
            grid-template-columns: 1fr 1fr;
          }
          .arrow-buttons {
            padding-top: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default TempleteCarrousel;
