import { useEffect, useRef, useState } from "react";

const StackSection = ({ children, first = false, dimNext = true }) => {
    const ref = useRef(null);
    const [dim, setDim] = useState(0);

    useEffect(() => {
        if (!dimNext) return;

        const el = ref.current;
        if (!el) return;

        const nextEl = el.nextElementSibling;
        if (!nextEl) return;

        const handleScroll = () => {
            const vh = window.innerHeight;
            const nextTop = nextEl.getBoundingClientRect().top;
            const progress =
                1 - Math.min(Math.max(nextTop / vh, 0), 1);

            setDim(progress * 0.55);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        handleScroll();

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, [dimNext]);

    return (
        <div
            ref={ref}
            className={`
                sticky
                top-0
                relative
                overflow-hidden
                ${first ? "" : "rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.18)]"}
            `}
        >
            {children}

            <div
                className="pointer-events-none absolute inset-0 bg-black"
                style={{ opacity: dim, transition: "opacity 80ms linear" }}
            />
        </div>
    );
};

export default StackSection;