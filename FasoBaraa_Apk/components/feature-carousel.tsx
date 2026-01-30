import { Button } from "@/components/ui/button"; // Assuming you have a Button component from shadcn/ui
import { cn } from "@/lib/utils/utils"; // Assuming you have a utility for class names
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

// --- TYPES ---
interface HeroProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  subtitle: string;
  autoPlay?: boolean;
  images: { src: string; alt: string }[];
  IndexSetter?: (index: number) => void;
  img_ClassName?: string;
  background_className?: string;
  text_className?: string;
  Main_className?: string;
}

// --- HERO SECTION COMPONENT ---
export const HeroSection = React.forwardRef<HTMLDivElement, HeroProps>(
  (
    {
      title,
      subtitle,
      images,
      className,
      autoPlay = true,
      IndexSetter,
      img_ClassName,
      background_className,
      text_className,
      Main_className = "h-[350px] md:h-[450px]",
      ...props
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = React.useState(
      Math.floor(images.length / 2)
    );

    const handleNext = React.useCallback(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, [images.length]);

    const handlePrev = () => {
      setCurrentIndex(
        (prevIndex) => (prevIndex - 1 + images.length) % images.length
      );
    };

    React.useEffect(() => {
      IndexSetter?.(currentIndex);
    }, [currentIndex]);

    if (autoPlay)
      React.useEffect(() => {
        const timer = setInterval(() => {
          handleNext();
        }, 4000);
        return () => clearInterval(timer);
      }, [handleNext]);

    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full  flex flex-col items-center justify-center overflow-x-hidden bg-background text-foreground p-4",
          className
        )}
        {...props}
      >
        {/* Background Gradient */}
        {/* <div
          className={cn(
            "absolute inset-0 z-0 opacity-20",
            background_className
          )}
          aria-hidden="true"
        >
          <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(128,90,213,0.3),rgba(255,255,255,0))]"></div>
          <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(0,123,255,0.3),rgba(255,255,255,0))]"></div>
        </div> */}

        {/* Content */}
        <div className="z-10 flex w-full flex-col items-center text-center space-y-8 md:space-y-12">
          {/* Header Section */}
          <div className={cn("space-y-4", text_className)}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter max-w-4xl">
              {title && title}
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">
              {subtitle}
            </p>
          </div>

          {/* Main Showcase Section */}
          <div
            className={cn(
              "relative w-full  flex items-center justify-center",
              Main_className
            )}
          >
            {/* Carousel Wrapper */}
            <div className="relative w-full h-full flex items-center justify-center [perspective:1000px]">
              {images.map((image, index) => {
                const offset = index - currentIndex;
                const total = images.length;
                let pos = (offset + total) % total;
                if (pos > Math.floor(total / 2)) {
                  pos = pos - total;
                }

                const isCenter = pos === 0;
                const isAdjacent = Math.abs(pos) === 1;

                return (
                  <div
                    key={index}
                    className={cn(
                      "absolute w-3/5 h-4/5  transition-all duration-500 ease-in-out",
                      "flex items-center justify-center ",
                      img_ClassName
                    )}
                    style={{
                      transform: `
                        translateX(${pos * 45}%) 
                        scale(${isCenter ? 1 : isAdjacent ? 0.85 : 0.7})
                        rotateY(${pos * -10}deg)
                      `,
                      zIndex: isCenter ? 10 : isAdjacent ? 5 : 1,
                      opacity: isCenter ? 1 : isAdjacent ? 0.4 : 0,
                      filter: isCenter ? "blur(0px)" : "blur(1px)",
                      visibility: Math.abs(pos) > 1 ? "hidden" : "visible",
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="object-cover w-full  h-full rounded-3xl border-2 border-foreground/10 shadow-2xl"
                    />
                  </div>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 rounded-full h-10 w-10 z-20 bg-background/50 backdrop-blur-sm"
              onClick={handlePrev}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 rounded-full h-10 w-10 z-20 bg-background/50 backdrop-blur-sm"
              onClick={handleNext}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

HeroSection.displayName = "HeroSection";
