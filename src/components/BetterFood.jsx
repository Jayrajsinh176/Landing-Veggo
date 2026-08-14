import React, { useEffect, useRef, useState } from "react";

const BetterFood = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const [restaurantCount, setRestaurantCount] = useState(0);
    const [cityCount, setCityCount] = useState(0);
    const [orderCount, setOrderCount] = useState(0);

    /* =====================================
       SECTION VISIBILITY
    ====================================== */

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.2,
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    /* =====================================
       NUMBER COUNT ANIMATION
    ====================================== */

    useEffect(() => {
        if (!isVisible) return;

        let animationFrame;
        let startTime = null;

        const startDelay = 1300;
        const duration = 800;

        const timer = setTimeout(() => {
            const animate = (timestamp) => {
                if (startTime === null) {
                    startTime = timestamp;
                }

                const progress = Math.min(
                    (timestamp - startTime) / duration,
                    1
                );

                const eased =
                    1 - Math.pow(1 - progress, 3);

                setRestaurantCount(Math.floor(50 * eased));
                setCityCount(Math.floor(2 * eased));
                setOrderCount(Math.floor(1000 * eased));

                if (progress < 1) {
                    animationFrame =
                        requestAnimationFrame(animate);
                } else {
                    setRestaurantCount(50);
                    setCityCount(2);
                    setOrderCount(1000);
                }
            };

            animationFrame =
                requestAnimationFrame(animate);
        }, startDelay);

        return () => {
            clearTimeout(timer);

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isVisible]);

    return (
        <>
            <style>{`
                /* =====================================
                   BETTER FOOD SECTION ANIMATIONS
                   UI / LAYOUT / POSITIONS UNCHANGED
                ====================================== */

                /* -------------------------------------
                   SMOOTH FOOD ENTRANCE
                ------------------------------------- */

                @keyframes betterFoodBurgerSmooth {
                    0% {
                        opacity: 0;
                        transform:
                            translate3d(-180px, 80px, 0)
                            scale(0.72)
                            rotate(-8deg);
                    }

                    55% {
                        opacity: 1;
                    }

                    75% {
                        transform:
                            translate3d(10px, -4px, 0)
                            scale(1.025)
                            rotate(1deg);
                    }

                    88% {
                        transform:
                            translate3d(-3px, 1px, 0)
                            scale(0.995)
                            rotate(0deg);
                    }

                    100% {
                        opacity: 1;
                        transform:
                            translate3d(0, 0, 0)
                            scale(1)
                            rotate(0deg);
                    }
                }

                @keyframes betterFoodMomosSmooth {
                    0% {
                        opacity: 0;
                        transform:
                            translate3d(180px, -80px, 0)
                            scale(0.72)
                            rotate(8deg);
                    }

                    55% {
                        opacity: 1;
                    }

                    75% {
                        transform:
                            translate3d(-10px, 5px, 0)
                            scale(1.025)
                            rotate(-1deg);
                    }

                    88% {
                        transform:
                            translate3d(3px, -1px, 0)
                            scale(0.995)
                            rotate(0deg);
                    }

                    100% {
                        opacity: 1;
                        transform:
                            translate3d(0, 0, 0)
                            scale(1)
                            rotate(0deg);
                    }
                }

                @keyframes betterFoodPizzaSmooth {
                    0% {
                        opacity: 0;
                        transform:
                            translate3d(180px, 100px, 0)
                            scale(0.72)
                            rotate(10deg);
                    }

                    55% {
                        opacity: 1;
                    }

                    75% {
                        transform:
                            translate3d(-10px, -5px, 0)
                            scale(1.025)
                            rotate(-1deg);
                    }

                    88% {
                        transform:
                            translate3d(3px, 1px, 0)
                            scale(0.995)
                            rotate(0deg);
                    }

                    100% {
                        opacity: 1;
                        transform:
                            translate3d(0, 0, 0)
                            scale(1)
                            rotate(0deg);
                    }
                }

                /* -------------------------------------
                   LANDING PULSE
                ------------------------------------- */

                @keyframes betterFoodLandingPulse {
                    0% {
                        transform: scale(1);
                    }

                    45% {
                        transform: scale(1.055);
                    }

                    100% {
                        transform: scale(1);
                    }
                }

                /* -------------------------------------
                   CENTER CONTENT
                ------------------------------------- */

                @keyframes betterFoodHeading {
                    0% {
                        opacity: 0;
                        transform: translateY(24px);
                    }

                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes betterFoodDescription {
                    0% {
                        opacity: 0;
                        transform: translateY(18px);
                    }

                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes betterFoodStats {
                    0% {
                        opacity: 0;
                        transform: translateY(20px);
                    }

                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* -------------------------------------
                   INITIAL STATE
                ------------------------------------- */

                .better-food-burger,
                .better-food-momos,
                .better-food-pizza {
                    opacity: 0;
                    will-change: transform, opacity;
                }

                .better-food-heading,
                .better-food-description,
                .better-food-stats {
                    opacity: 0;
                    will-change: transform, opacity;
                }

                /* -------------------------------------
                   BURGER
                ------------------------------------- */

                .better-food-visible .better-food-burger {
                    animation:
                        betterFoodBurgerSmooth
                        720ms
                        cubic-bezier(0.16, 1, 0.3, 1)
                        0ms
                        forwards,
                        betterFoodLandingPulse
                        220ms
                        ease-out
                        720ms
                        forwards;
                }

                /* -------------------------------------
                   MOMOS
                ------------------------------------- */

                .better-food-visible .better-food-momos {
                    animation:
                        betterFoodMomosSmooth
                        720ms
                        cubic-bezier(0.16, 1, 0.3, 1)
                        130ms
                        forwards,
                        betterFoodLandingPulse
                        220ms
                        ease-out
                        850ms
                        forwards;
                }

                /* -------------------------------------
                   PIZZA
                ------------------------------------- */

                .better-food-visible .better-food-pizza {
                    animation:
                        betterFoodPizzaSmooth
                        720ms
                        cubic-bezier(0.16, 1, 0.3, 1)
                        260ms
                        forwards,
                        betterFoodLandingPulse
                        220ms
                        ease-out
                        980ms
                        forwards;
                }

                /* -------------------------------------
                   HEADING
                ------------------------------------- */

                .better-food-visible .better-food-heading {
                    animation:
                        betterFoodHeading
                        420ms
                        cubic-bezier(0.16, 1, 0.3, 1)
                        570ms
                        forwards;
                }

                /* -------------------------------------
                   DESCRIPTION
                ------------------------------------- */

                .better-food-visible .better-food-description {
                    animation:
                        betterFoodDescription
                        380ms
                        cubic-bezier(0.16, 1, 0.3, 1)
                        700ms
                        forwards;
                }

                /* -------------------------------------
                   STATISTICS
                ------------------------------------- */

                .better-food-visible .better-food-stats {
                    animation:
                        betterFoodStats
                        420ms
                        cubic-bezier(0.16, 1, 0.3, 1)
                        820ms
                        forwards;
                }

                /* -------------------------------------
                   REDUCED MOTION
                ------------------------------------- */

                @media (prefers-reduced-motion: reduce) {
                    .better-food-burger,
                    .better-food-momos,
                    .better-food-pizza,
                    .better-food-heading,
                    .better-food-description,
                    .better-food-stats {
                        animation: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                    }
                }
            `}</style>

            <section
                ref={sectionRef}
                id="better-food"
                className={`
    relative
    flex
    min-h-[70vh]
    w-full
    items-center
    justify-center
    overflow-hidden
    bg-[#fdfdfd]
    px-5
    py-12

    sm:px-8
    sm:py-16

    md:px-12
    md:py-20

    lg:px-16
    lg:py-24

    ${isVisible ? "better-food-visible" : ""}
`}
            >
                {/* =====================================
                    BURGER
                ====================================== */}

                <img
                    src="/Burger.png"
                    alt="Burger"
                    className="
                        better-food-burger
                        absolute
                        left-0
                        top-6
                        z-10
                        w-24
                        object-contain

                        xs:left-[2%]
                        xs:top-[2%]

                        sm:left-[6%]
                        sm:top-[18%]
                        sm:w-[125px]

                        md:left-[11%]
                        md:top-[27%]
                        md:w-[170px]

                        lg:left-[6%]
                        lg:top-[23%]
                        lg:w-[310px]
                    "
                />

                {/* =====================================
                    PIZZA — MOVED TO MOMOS POSITION
                ====================================== */}

                <img
                    src="/Pizza.png"
                    alt="Pizza"
                    className="
                        better-food-momos
                        absolute
                        right-0
                        top-8
                        z-10
                        w-24
                        object-contain

                        xs:right-[2%]
                        xs:top-[2%]

                        sm:right-[5%]
                        sm:top-[10%]
                        sm:w-[120px]

                        md:right-[10%]
                        md:top-[13%]
                        md:w-[165px]

                        lg:right-[6%]
                        lg:top-[5%]
                        lg:w-[290px]
                    "
                />

                {/* =====================================
                    VEG BIRYANI — MOVED TO PIZZA POSITION
                ====================================== */}

                <img
                    src="/Biryani_2.png"
                    alt="Veg Biryani"
                    className="
                        better-food-pizza
                        absolute
                        right-10
                        top-[44%]
                        z-10
                        w-20
                        object-contain

                        xs:right-[1%]
                        xs:top-[50%]

                        sm:right-[4%]
                        sm:top-[52%]
                        sm:w-[125px]

                        md:right-[9%]
                        md:top-[43%]
                        md:w-[175px]

                        lg:right-[4%]
                        lg:top-[53%]
                        lg:w-[280px]
                    "
                />

                {/* =====================================
                    CENTER CONTENT
                ====================================== */}

                <div
                    className="
                        relative
                        z-20
                        flex
                        w-full
                        max-w-[900px]
                        flex-col
                        items-center
                        pt-16
                        text-center

                        sm:pt-0
                    "
                >
                    {/* Heading */}

                    <h2
                        className="
                            better-food-heading
                            text-4xl
                            font-bold
                            leading-[1.1]
                            tracking-tight
                            text-[#2563EB]

                            sm:text-5xl
                            md:text-6xl
                            lg:text-6xl
                        "
                    >
                        Deliciously Veg,
                        <br />
                        Delivered with Love
                    </h2>

                    {/* Description */}

                    <p
                        className="
                            better-food-description
                            mt-5
                            max-w-[620px]
                            text-base
                            font-medium
                            leading-relaxed
                            text-[#52658a]

                            sm:mt-6
                            sm:text-lg

                            md:mt-7
                            md:text-xl
                        "
                    >
                        Discover fresh and delicious vegetarian food
                        <br className="hidden sm:block" />
                        from your favourite restaurants, delivered
                        <br className="hidden sm:block" />
                        straight to your doorstep
                    </p>

                    {/* =====================================
                        STATISTICS
                    ====================================== */}

                    <div
                        className="
                            better-food-stats
                            mt-16
                            w-full
                            max-w-[790px]

                            sm:mt-20

                            md:mt-24
                        "
                    >
                        {/* =================================
                            MOBILE / TABLET
                        ================================= */}

                        <div
                            className="
                                flex
                                flex-col
                                items-center
                                gap-4

                                md:hidden
                            "
                        >
                            {/* Restaurants */}

                            <div
                                className="
                                    z-10
                                    flex
                                    w-[78%]
                                    max-w-[280px]
                                    -rotate-6
                                    items-center
                                    gap-4
                                    rounded-2xl
                                    border
                                    border-gray-100
                                    bg-white
                                    px-5
                                    py-4
                                    shadow-[0_8px_24px_rgba(0,0,0,0.12)]

                                    xs:w-[85%]

                                    sm:w-[70%]
                                    sm:max-w-[320px]
                                    sm:gap-5
                                    sm:px-6
                                    sm:py-5
                                "
                            >
                                <div
                                    className="
                                        flex
                                        h-11
                                        w-11
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-[#eff6ff]

                                        sm:h-14
                                        sm:w-14
                                    "
                                >
                                    <svg
                                        viewBox="0 0 48 48"
                                        className="h-6 w-6 sm:h-7 sm:w-7"
                                        fill="none"
                                    >
                                        <rect
                                            x="6"
                                            y="20"
                                            width="36"
                                            height="22"
                                            rx="2"
                                            stroke="#2563EB"
                                            strokeWidth="2.2"
                                            fill="#fff"
                                        />

                                        <path
                                            d="M4 20l4-12h32l4 12"
                                            stroke="#2563EB"
                                            strokeWidth="2.2"
                                            strokeLinejoin="round"
                                            fill="#fff"
                                        />

                                        <rect
                                            x="18"
                                            y="28"
                                            width="12"
                                            height="14"
                                            rx="1"
                                            stroke="#2563EB"
                                            strokeWidth="1.8"
                                            fill="#eff6ff"
                                        />

                                        <line
                                            x1="4"
                                            y1="20"
                                            x2="44"
                                            y2="20"
                                            stroke="#2563EB"
                                            strokeWidth="2"
                                        />

                                        <line
                                            x1="15"
                                            y1="8"
                                            x2="15"
                                            y2="20"
                                            stroke="#2563EB"
                                            strokeWidth="1.5"
                                        />

                                        <line
                                            x1="24"
                                            y1="8"
                                            x2="24"
                                            y2="20"
                                            stroke="#2563EB"
                                            strokeWidth="1.5"
                                        />

                                        <line
                                            x1="33"
                                            y1="8"
                                            x2="33"
                                            y2="20"
                                            stroke="#2563EB"
                                            strokeWidth="1.5"
                                        />
                                    </svg>
                                </div>

                                <div className="flex flex-col text-left">
                                    <span className="text-xl font-bold text-[#1f2a3d] sm:text-2xl">
                                        {restaurantCount}+
                                    </span>

                                    <span className="text-xs text-[#52658a] sm:text-sm">
                                        restaurants
                                    </span>
                                </div>
                            </div>

                            {/* Cities */}

                            <div
                                className="
                                    z-20
                                    flex
                                    w-[78%]
                                    max-w-[280px]
                                    -mt-2
                                    translate-x-[10%]
                                    rotate-3
                                    items-center
                                    gap-4
                                    rounded-2xl
                                    border
                                    border-gray-100
                                    bg-white
                                    px-5
                                    py-4
                                    shadow-[0_8px_24px_rgba(0,0,0,0.14)]

                                    xs:w-[85%]

                                    sm:w-[70%]
                                    sm:max-w-[320px]
                                    sm:gap-5
                                    sm:px-6
                                    sm:py-5
                                "
                            >
                                <div
                                    className="
                                        flex
                                        h-11
                                        w-11
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-[#eff6ff]

                                        sm:h-14
                                        sm:w-14
                                    "
                                >
                                    <svg
                                        viewBox="0 0 48 48"
                                        className="h-6 w-6 sm:h-7 sm:w-7"
                                        fill="none"
                                    >
                                        <path
                                            d="M24 4C17.4 4 12 9.4 12 16c0 9 12 28 12 28s12-19 12-28c0-6.6-5.4-12-12-12z"
                                            fill="#eff6ff"
                                            stroke="#2563EB"
                                            strokeWidth="2.2"
                                        />

                                        <circle
                                            cx="24"
                                            cy="16"
                                            r="4.5"
                                            fill="#2563EB"
                                        />
                                    </svg>
                                </div>

                                <div className="flex flex-col text-left">
                                    <span className="text-xl font-bold text-[#1f2a3d] sm:text-2xl">
                                        {cityCount}+
                                    </span>

                                    <span className="text-xs text-[#52658a] sm:text-sm">
                                        cities
                                    </span>
                                </div>
                            </div>

                            {/* Orders */}

                            <div
                                className="
                                    z-30
                                    flex
                                    w-[78%]
                                    max-w-[280px]
                                    -mt-2
                                    -rotate-3
                                    items-center
                                    gap-4
                                    rounded-2xl
                                    border
                                    border-gray-100
                                    bg-white
                                    px-5
                                    py-4
                                    shadow-[0_8px_24px_rgba(0,0,0,0.16)]

                                    xs:w-[85%]

                                    sm:w-[70%]
                                    sm:max-w-[320px]
                                    sm:gap-5
                                    sm:px-6
                                    sm:py-5
                                "
                            >
                                <div
                                    className="
                                        flex
                                        h-11
                                        w-11
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-[#eff6ff]

                                        sm:h-14
                                        sm:w-14
                                    "
                                >
                                    <svg
                                        viewBox="0 0 48 48"
                                        className="h-6 w-6 sm:h-7 sm:w-7"
                                        fill="none"
                                    >
                                        <rect
                                            x="12"
                                            y="4"
                                            width="24"
                                            height="40"
                                            rx="2"
                                            fill="#fff"
                                            stroke="#2563EB"
                                            strokeWidth="2.2"
                                        />

                                        <path
                                            d="M20 4h8v5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V4z"
                                            fill="#eff6ff"
                                            stroke="#2563EB"
                                            strokeWidth="1.8"
                                        />

                                        <line
                                            x1="18"
                                            y1="22"
                                            x2="30"
                                            y2="22"
                                            stroke="#2563EB"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />

                                        <line
                                            x1="18"
                                            y1="28"
                                            x2="27"
                                            y2="28"
                                            stroke="#2563EB"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />

                                        <line
                                            x1="18"
                                            y1="34"
                                            x2="25"
                                            y2="34"
                                            stroke="#2563EB"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div>

                                <div className="flex flex-col text-left">
                                    <span className="text-xl font-bold text-[#1f2a3d] sm:text-2xl">
                                        {orderCount}+
                                    </span>

                                    <span className="text-xs text-[#52658a] sm:text-sm">
                                        orders delivered
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* =================================
                            DESKTOP
                        ================================= */}

                        <div
                            className="
                                hidden
                                w-full
                                max-w-[900px]
                                flex-col
                                items-center
                                rounded-[2rem]
                                border
                                border-gray-100
                                bg-white
                                px-10
                                py-7
                                shadow-[0_10px_35px_rgba(0,0,0,0.08)]

                                md:flex
                                md:flex-row
                                md:justify-between
                                md:gap-8
                                md:px-12
                                md:py-8

                                lg:px-16
                            "
                        >
                            {/* Restaurants */}

                            <div className="flex items-center gap-4">
                                <div className="flex flex-col text-left">
                                    <span className="text-2xl font-bold text-[#1f2a3d] lg:text-3xl">
                                        {restaurantCount}+
                                    </span>

                                    <span className="text-sm text-[#52658a] lg:text-base">
                                        restaurants
                                    </span>
                                </div>

                                <svg
                                    viewBox="0 0 48 48"
                                    className="h-9 w-9 shrink-0 lg:h-11 lg:w-11"
                                    fill="none"
                                >
                                    <rect
                                        x="6"
                                        y="20"
                                        width="36"
                                        height="22"
                                        rx="2"
                                        stroke="#2563EB"
                                        strokeWidth="2.2"
                                        fill="#fff"
                                    />

                                    <path
                                        d="M4 20l4-12h32l4 12"
                                        stroke="#2563EB"
                                        strokeWidth="2.2"
                                        strokeLinejoin="round"
                                        fill="#fff"
                                    />

                                    <rect
                                        x="18"
                                        y="28"
                                        width="12"
                                        height="14"
                                        rx="1"
                                        stroke="#2563EB"
                                        strokeWidth="1.8"
                                        fill="#eff6ff"
                                    />

                                    <line
                                        x1="4"
                                        y1="20"
                                        x2="44"
                                        y2="20"
                                        stroke="#2563EB"
                                        strokeWidth="2"
                                    />

                                    <line
                                        x1="15"
                                        y1="8"
                                        x2="15"
                                        y2="20"
                                        stroke="#2563EB"
                                        strokeWidth="1.5"
                                    />

                                    <line
                                        x1="24"
                                        y1="8"
                                        x2="24"
                                        y2="20"
                                        stroke="#2563EB"
                                        strokeWidth="1.5"
                                    />

                                    <line
                                        x1="33"
                                        y1="8"
                                        x2="33"
                                        y2="20"
                                        stroke="#2563EB"
                                        strokeWidth="1.5"
                                    />
                                </svg>
                            </div>

                            <div className="hidden h-14 w-px bg-gray-200 md:block" />

                            {/* Cities */}

                            <div className="flex items-center gap-4">
                                <div className="flex flex-col text-left">
                                    <span className="text-2xl font-bold text-[#1f2a3d] lg:text-3xl">
                                        {cityCount}+
                                    </span>

                                    <span className="text-sm text-[#52658a] lg:text-base">
                                        cities
                                    </span>
                                </div>

                                <svg
                                    viewBox="0 0 48 48"
                                    className="h-9 w-9 shrink-0 lg:h-11 lg:w-11"
                                    fill="none"
                                >
                                    <path
                                        d="M24 4C17.4 4 12 9.4 12 16c0 9 12 28 12 28s12-19 12-28c0-6.6-5.4-12-12-12z"
                                        fill="#eff6ff"
                                        stroke="#2563EB"
                                        strokeWidth="2.2"
                                    />

                                    <circle
                                        cx="24"
                                        cy="16"
                                        r="4.5"
                                        fill="#2563EB"
                                    />
                                </svg>
                            </div>

                            <div className="hidden h-14 w-px bg-gray-200 md:block" />

                            {/* Orders */}

                            <div className="flex items-center gap-4">
                                <div className="flex flex-col text-left">
                                    <span className="text-2xl font-bold text-[#1f2a3d] lg:text-3xl">
                                        {orderCount}+
                                    </span>

                                    <span className="text-sm text-[#52658a] lg:text-base">
                                        orders delivered
                                    </span>
                                </div>

                                <svg
                                    viewBox="0 0 48 48"
                                    className="h-9 w-9 shrink-0 lg:h-11 lg:w-11"
                                    fill="none"
                                >
                                    <rect
                                        x="12"
                                        y="4"
                                        width="24"
                                        height="40"
                                        rx="2"
                                        fill="#fff"
                                        stroke="#2563EB"
                                        strokeWidth="2.2"
                                    />

                                    <path
                                        d="M20 4h8v5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V4z"
                                        fill="#eff6ff"
                                        stroke="#2563EB"
                                        strokeWidth="1.8"
                                    />

                                    <line
                                        x1="18"
                                        y1="22"
                                        x2="30"
                                        y2="22"
                                        stroke="#2563EB"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />

                                    <line
                                        x1="18"
                                        y1="28"
                                        x2="27"
                                        y2="28"
                                        stroke="#2563EB"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />

                                    <line
                                        x1="18"
                                        y1="34"
                                        x2="25"
                                        y2="34"
                                        stroke="#2563EB"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BetterFood;