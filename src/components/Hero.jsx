import React from "react";

const Hero = () => {
    return (
        <>
            <style>{`
                /* ================================
                   VEGGO HERO ANIMATIONS ONLY
                   UI / LAYOUT REMAINS UNCHANGED
                ================================= */

                @keyframes heroBgZoom {
                    0% {
                        transform: scale(1);
                    }
                    100% {
                        transform: scale(1.05);
                    }
                }

                @keyframes heroLogoReveal {
                    0% {
                        opacity: 0;
                        transform: scale(0.92) translateY(18px);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                @keyframes heroHeadingReveal {
                    0% {
                        opacity: 0;
                        transform: translateY(24px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes heroTextReveal {
                    0% {
                        opacity: 0;
                        transform: translateY(18px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes heroButtonsReveal {
                    0% {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .hero-bg-animation {
                    animation: heroBgZoom 12s ease-out forwards;
                    transform-origin: center center;
                }

                .hero-logo-animation {
                    opacity: 0;
                    animation: heroLogoReveal 0.75s ease-out 0.1s forwards;
                }

                .hero-heading-animation {
                    opacity: 0;
                    animation: heroHeadingReveal 0.7s ease-out 0.4s forwards;
                }

                .hero-text-animation {
                    opacity: 0;
                    animation: heroTextReveal 0.65s ease-out 0.7s forwards;
                }

                .hero-buttons-animation {
                    opacity: 0;
                    animation: heroButtonsReveal 0.65s ease-out 0.9s forwards;
                }

                /* Keep existing hover UI, only make it smoother */
                .hero-app-button {
                    transition:
                        transform 300ms ease-in-out,
                        box-shadow 300ms ease-in-out,
                        background-color 300ms ease-in-out;
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-bg-animation,
                    .hero-logo-animation,
                    .hero-heading-animation,
                    .hero-text-animation,
                    .hero-buttons-animation {
                        animation: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                    }
                }
            `}</style>

            <section
                id="home"
                className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black"
            >
                {/* Background Video */}
                <video
                    className="hero-bg-animation absolute inset-0 z-10 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                // poster="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85"
                >
                    <source src="/food-bg.mp4" type="video/mp4" />
                </video>

                {/* Overlay */}
                <div className="absolute inset-0 z-20 bg-black/45" />

                {/* EVERYTHING CENTERED TOGETHER */}
                <div
                    className="
                        relative
                        z-30
                        flex
                        w-full
                        flex-col
                        items-center
                        justify-center
                        px-4
                        text-center
                        -translate-y-8
                        sm:-translate-y-10
                        md:-translate-y-12
                        lg:-translate-y-14
                    "
                >
                    {/* Logo */}
                    <div
                        className="
                            hero-logo-animation
                            flex
                            w-full
                            justify-center
                            overflow-visible
                        "
                    >
                        <img
                            src="/veggo-logo.png"
                            alt="VegGo"
                            className="
        hero-logo-hover
        block
        h-auto
        w-[65vw]
        max-w-[280px]
        -translate-x-[5%]

        sm:w-[55vw]
        sm:max-w-[340px]
        sm:-translate-x-[5%]

        md:w-[48vw]
        md:max-w-[420px]
        md:-translate-x-[5%]

        lg:w-[460px]
        lg:max-w-[460px]
        lg:-translate-x-[5%]
    "
                        />
                    </div>

                    {/* Heading */}
                    <h1
                        className="
                            hero-heading-animation
                            -mt-12
                            w-full
                            max-w-[900px]
                            text-3xl
                            font-extrabold
                            leading-[1.12]
                            tracking-tight
                            text-white

                            sm:-mt-16
                            sm:text-4xl

                            md:-mt-18
                            md:text-5xl

                            lg:-mt-32
                            lg:text-6xl
                        "
                    >
                        <span
                            className="
                                relative
                                mx-auto
                                block
                                h-[1.2em]
                                w-[10em]
                                overflow-hidden
                            "
                        >
                            <span className="absolute inset-x-0 top-0 block text-center animate-location-flip">
                                #1 Bharuch
                            </span>

                            <span className="absolute inset-x-0 top-0 block text-center animate-location-flip-delay">
                                #1 Ankleshwar
                            </span>
                        </span>

                        <span className="mt-2 block">
                            Veg Food Delivery App
                        </span>
                    </h1>

                    {/* Description */}
                    <p
                        className="
                            hero-text-animation
                            mt-2
                            max-w-[600px]
                            text-base
                            font-medium
                            leading-relaxed
                            text-white/95

                            sm:mt-6
                            sm:text-lg

                            md:mt-5
                            md:text-xl

                            lg:mt-2
                            lg:text-2xl
                        "
                    >
                        Craving veg ? We’ve got you covered,
                        <br />
                        your favorite flavors, just a VegGo away.
                    </p>

                    {/* App Buttons */}
                    <div
                        className="
                            hero-buttons-animation
                            mt-6
                            flex
                            w-full
                            flex-col
                            items-center
                            justify-center
                            gap-3

                            sm:mt-7
                            sm:flex-row
                            sm:gap-4
                        "
                    >

                        {/* Mobile - Order on App */}
                        <a
                            href="#"
                            className="
                                hero-app-button
                                flex
                                h-[58px]
                                w-[210px]
                                items-center
                                justify-center
                                rounded-[10px]
                                bg-blue-700
                                px-4
                                py-2
                                text-[18px]
                                font-semibold
                                text-white
                                no-underline
                                shadow-md
                                transition-all
                                duration-300
                                ease-in-out
                                hover:bg-blue-900
                                hover:-translate-y-1
                                hover:shadow-lg
                                active:translate-y-0

                                sm:hidden
                            "
                        >
                            Order on App
                        </a>

                        {/* Google Play */}
                        <a
                            className="
                                hero-app-button
                                hidden
                                h-[58px]
                                w-[210px]
                                items-center
                                justify-center
                                gap-2.5
                                rounded-[10px]
                                border
                                border-white/50
                                bg-black
                                px-4
                                py-2
                                text-white
                                no-underline
                                transition-transform
                                duration-200
                                hover:-translate-y-0.5

                                sm:flex
                                sm:h-[64px]
                                sm:w-[220px]
                            "
                            href="#"
                        >
                            <svg
                                viewBox="0 0 48 48"
                                className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fill="#4CAF50"
                                    d="M42.6 20.1 10.3 2.4C8.6 1.5 6.6 1.6 5 2.6L27.5 25 42.6 20.1z"
                                />
                                <path
                                    fill="#F44336"
                                    d="M5 2.6C3.8 3.4 3 4.8 3 6.4v35.2c0 1.6.8 3 2 3.8l22.5-20.4L5 2.6z"
                                />
                                <path
                                    fill="#FFC107"
                                    d="m27.5 25 15.1 4.9c1.4-.9 2.4-2.4 2.4-4.1 0-1.6-1-3.1-2.4-3.9L27.5 25z"
                                />
                                <path
                                    fill="#2196F3"
                                    d="M5 45.4c1.6 1 3.6 1.1 5.3.2l32.3-17.7L27.5 25 5 45.4z"
                                />
                            </svg>

                            <div className="flex flex-col items-start justify-center leading-none">
                                <small className="mb-1 text-[9px] font-normal leading-tight sm:text-[11px]">
                                    GET IT ON
                                </small>

                                <strong className="whitespace-nowrap text-[18px] font-medium leading-none sm:text-[20px]">
                                    Google Play
                                </strong>
                            </div>
                        </a>

                        {/* App Store */}
                        <a
                            className="
                                hero-app-button
                                hidden
                                h-[58px]
                                w-[210px]
                                items-center
                                justify-center
                                gap-2.5
                                rounded-[10px]
                                border
                                border-white/50
                                bg-black
                                px-4
                                py-2
                                text-white
                                no-underline
                                transition-transform
                                duration-200
                                hover:-translate-y-0.5

                                sm:flex
                                sm:h-[64px]
                                sm:w-[220px]
                            "
                            href="#"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                                fill="#fff"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                            </svg>

                            <div className="flex flex-col items-start justify-center leading-none">
                                <small className="mb-1 text-[9px] font-normal leading-tight sm:text-[11px]">
                                    DOWNLOAD ON THE
                                </small>

                                <strong className="whitespace-nowrap text-[18px] font-medium leading-none sm:text-[20px]">
                                    App Store
                                </strong>
                            </div>
                        </a>

                    </div>
                </div>
            </section>
        </>
    );
};

export default Hero;