import React, { useEffect, useRef, useState } from "react";

const VegGoEcosystem = () => {
  const apps = [
    {
      key: "customer",
      title: "VegGo Customer",
      description:
        "Discover delicious vegetarian food, order your favorites, and enjoy fast doorstep delivery.",
      button: "Explore Customer App",
    },

    {
      key: "restaurant",
      title: "VegGo Restaurant",
      description:
        "Manage your restaurant, receive orders, grow your business, and reach more customers.",
      button: "Explore Restaurant App",
    },

    {
      key: "rider",
      title: "VegGo Rider",
      description:
        "Deliver orders, earn more, manage your rides, and stay connected with VegGo.",
      button: "Explore Rider App",
    },
  ];

  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [activeMobileCard, setActiveMobileCard] = useState(0);

  /* =====================================================
     SECTION VISIBILITY
     REPLAY WHEN SCROLLING BACK
  ===================================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.18,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  /* =====================================================
     MOBILE AUTO SLIDER
  ===================================================== */

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveMobileCard((prev) => (prev + 1) % apps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isVisible, apps.length]);

  return (
    <>
      <style>{`
        /* =====================================================
           HEADING / SCROLL FLOAT
        ===================================================== */

        @keyframes ecosystemEyebrowIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ecosystemHeadingIn {
          0% {
            opacity: 0;
            transform: translateY(35px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ecosystemDescriptionIn {
          0% {
            opacity: 0;
            transform: translateY(22px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ecosystem-eyebrow {
          opacity: 0;
        }

        .ecosystem-heading {
          opacity: 0;
        }

        .ecosystem-description {
          opacity: 0;
        }

        .ecosystem-visible .ecosystem-eyebrow {
          animation:
            ecosystemEyebrowIn
            550ms
            cubic-bezier(0.16, 1, 0.3, 1)
            forwards;
        }

        .ecosystem-visible .ecosystem-heading {
          animation:
            ecosystemHeadingIn
            750ms
            cubic-bezier(0.16, 1, 0.3, 1)
            120ms
            forwards;
        }

        .ecosystem-visible .ecosystem-description {
          animation:
            ecosystemDescriptionIn
            600ms
            cubic-bezier(0.16, 1, 0.3, 1)
            300ms
            forwards;
        }

        /* =====================================================
           DESKTOP CARD ANIMATION
        ===================================================== */

        @keyframes ecosystemCardIn {
          0% {
            opacity: 0;
            transform: translateY(35px) scale(0.97);
          }

          70% {
            opacity: 1;
            transform: translateY(-3px) scale(1.005);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .ecosystem-desktop-card {
          opacity: 0;
        }

        .ecosystem-visible .ecosystem-desktop-card-1 {
          animation:
            ecosystemCardIn
            650ms
            cubic-bezier(0.16, 1, 0.3, 1)
            550ms
            forwards;
        }

        .ecosystem-visible .ecosystem-desktop-card-2 {
          animation:
            ecosystemCardIn
            650ms
            cubic-bezier(0.16, 1, 0.3, 1)
            750ms
            forwards;
        }

        .ecosystem-visible .ecosystem-desktop-card-3 {
          animation:
            ecosystemCardIn
            650ms
            cubic-bezier(0.16, 1, 0.3, 1)
            950ms
            forwards;
        }

        /* =====================================================
           BOTTOM TEXT
        ===================================================== */

        @keyframes ecosystemBottomIn {
          0% {
            opacity: 0;
            transform: translateY(15px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ecosystem-bottom {
          opacity: 0;
        }

        .ecosystem-visible .ecosystem-bottom {
          animation:
            ecosystemBottomIn
            600ms
            cubic-bezier(0.16, 1, 0.3, 1)
            1200ms
            forwards;
        }

        /* =====================================================
           MOBILE CARD
        ===================================================== */

        @keyframes ecosystemMobileCardIn {
          0% {
            opacity: 0;
            transform: translateX(25px) scale(0.985);
          }

          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .ecosystem-mobile-card {
          animation:
            ecosystemMobileCardIn
            500ms
            cubic-bezier(0.16, 1, 0.3, 1)
            forwards;
        }

        /* =====================================================
           MOBILE DOT
        ===================================================== */

        .ecosystem-dot {
          transition:
            width 300ms ease,
            opacity 300ms ease,
            transform 300ms ease;
        }

        /* =====================================================
           REDUCED MOTION
        ===================================================== */

        @media (prefers-reduced-motion: reduce) {
          .ecosystem-eyebrow,
          .ecosystem-heading,
          .ecosystem-description,
          .ecosystem-desktop-card,
          .ecosystem-bottom {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }

          .ecosystem-mobile-card {
            animation: none !important;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        id="veggo-apps"
        className={`
          relative
          overflow-hidden
          bg-white
          px-5
          py-20
          sm:px-8
          sm:py-24
          md:px-10
          md:py-28
          lg:px-12
          lg:py-32

          ${isVisible ? "ecosystem-visible" : ""}
        `}
      >
        <div className="relative mx-auto max-w-[1450px]">

          {/* =========================
              HEADING
          ========================== */}

          <div
            className="
              mx-auto
              mb-14
              max-w-[780px]
              text-center
              sm:mb-16
              md:mb-20
            "
          >
            {/* Eyebrow */}

            <div
              className="
                ecosystem-eyebrow
                mb-5
                flex
                items-center
                justify-center
                gap-3
                sm:mb-6
              "
            >
              <span
                className="
                  h-px
                  w-10
                  bg-[#d7e7f5]
                  sm:w-16
                "
              />

              <span
                className="
                  font-['Poppins']
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.24em]
                  text-[#6d87a0]
                  sm:text-xs
                "
              >
                VegGo Ecosystem
              </span>

              <span
                className="
                  h-px
                  w-10
                  bg-[#d7e7f5]
                  sm:w-16
                "
              />
            </div>

            {/* Heading */}

            <h2
              className="
                ecosystem-heading
                font-['Poppins']
                text-[40px]
                font-bold
                leading-[1.05]
                tracking-[-1.8px]
                text-[#2563EB]
                sm:text-5xl
                md:text-6xl
                lg:text-[62px]
              "
            >
              One ecosystem.
              <br />

              <span className="text-[#182b3b]">
                Three powerful experiences.
              </span>
            </h2>

            {/* Description */}

            <p
              className="
                ecosystem-description
                mx-auto
                mt-6
                max-w-[650px]
                font-['DM_Sans']
                text-[15px]
                leading-6
                text-[#63788c]
                sm:mt-7
                sm:text-base
                sm:leading-7
                md:text-lg
              "
            >
              VegGo brings customers, restaurants, and riders together through
              one seamless food delivery ecosystem.
            </p>
          </div>

          {/* =====================================================
              DESKTOP / TABLET CARDS
          ===================================================== */}

          <div
            className="
              veggo-apps-grid
              mx-auto
              hidden
              max-w-[1180px]
              grid-cols-3
              gap-7

              sm:gap-10

              md:grid

              lg:gap-8
            "
          >
            {apps.map((app, index) => (
              <div
                key={app.key}
                className={`
                  ecosystem-desktop-card
                  ecosystem-desktop-card-${index + 1}
                  veggo-app-card
                  veggo-card-${index + 1}
                  group

                  relative
                  flex
                  min-h-[475px]
                  flex-col
                  items-center

                  rounded-[28px]

                  border
                  border-[#dce8ff]

                  bg-white

                  px-7
                  py-9

                  text-center

                  shadow-[0_8px_25px_rgba(37,99,235,0.045)]

                  transition-all
                  duration-500

                  hover:-translate-y-2
                  hover:border-[#bfd5ff]
                  hover:shadow-[0_20px_45px_rgba(37,99,235,0.10)]

                  sm:min-h-[495px]
                  sm:px-8

                  md:min-h-[475px]
                  md:px-6

                  lg:min-h-[500px]
                  lg:px-8
                `}
              >
                {/* =========================
                    LOGO BOX
                ========================== */}

                <div
                  className="
                    relative
                    z-10

                    flex
                    h-[150px]
                    w-[150px]
                    items-center
                    justify-center

                    overflow-hidden

                    rounded-[30px]

                    bg-[#2563EB]

                    shadow-[0_12px_30px_rgba(37,99,235,0.16)]

                    transition-all
                    duration-500

                    group-hover:scale-[1.04]
                    group-hover:-rotate-1
                    group-hover:shadow-[0_18px_40px_rgba(37,99,235,0.22)]

                    sm:h-[160px]
                    sm:w-[160px]
                  "
                >
                  <img
                    src="/veggo-logo.png"
                    alt="VegGo"
                    className="
                      w-[105px]
                      max-w-[70%]
                      object-contain
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />
                </div>

                {/* =========================
                    TITLE
                ========================== */}

                <h3
                  className="
                    mt-7
                    font-['Poppins']
                    text-[21px]
                    font-bold
                    tracking-[-0.5px]
                    text-[#182b3b]
                    sm:text-[23px]
                  "
                >
                  {app.title}
                </h3>

                {/* Blue line */}

                <span
                  className="
                    mt-3
                    h-[3px]
                    w-7
                    rounded-full
                    bg-[#2563EB]

                    transition-all
                    duration-500

                    group-hover:w-11
                  "
                />

                {/* =========================
                    DESCRIPTION
                ========================== */}

                <p
                  className="
                    mt-4
                    max-w-[290px]
                    font-['DM_Sans']
                    text-[15px]
                    leading-6
                    text-[#63788c]

                    sm:text-base
                    sm:leading-7
                  "
                >
                  {app.description}
                </p>

                {/* =========================
                    CTA
                ========================== */}

                <button
                  type="button"
                  className="
                    mt-auto
                    flex
                    items-center
                    gap-2

                    pt-7

                    font-['DM_Sans']
                    text-sm
                    font-semibold
                    text-[#2563EB]

                    transition-all
                    duration-300

                    hover:gap-3
                  "
                >
                  {app.button}

                  <span
                    className="
                      flex
                      h-[19px]
                      w-[19px]
                      items-center
                      justify-center

                      rounded-full

                      bg-[#2563EB]

                      text-[10px]
                      font-bold
                      text-white

                      transition-transform
                      duration-300

                      group-hover:translate-x-1
                    "
                  >
                    →
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* =====================================================
              MOBILE SINGLE CARD AUTO SLIDER
          ===================================================== */}

          <div className="md:hidden">
            <div className="relative mx-auto max-w-[500px]">

              {apps.map((app, index) => {
                if (index !== activeMobileCard) return null;

                return (
                  <div
                    key={`${app.key}-${activeMobileCard}`}
                    className="
                      ecosystem-mobile-card
                      veggo-app-card
                      group

                      relative
                      flex
                      min-h-[475px]
                      flex-col
                      items-center

                      rounded-[28px]

                      border
                      border-[#dce8ff]

                      bg-white

                      px-7
                      py-9

                      text-center

                      shadow-[0_8px_25px_rgba(37,99,235,0.045)]

                      transition-all
                      duration-500

                      hover:-translate-y-2
                      hover:border-[#bfd5ff]
                      hover:shadow-[0_20px_45px_rgba(37,99,235,0.10)]

                      sm:min-h-[495px]
                      sm:px-8
                    "
                  >
                    {/* =========================
                        LOGO BOX
                    ========================== */}

                    <div
                      className="
                        relative
                        z-10

                        flex
                        h-[150px]
                        w-[150px]
                        items-center
                        justify-center

                        overflow-hidden

                        rounded-[30px]

                        bg-[#2563EB]

                        shadow-[0_12px_30px_rgba(37,99,235,0.16)]

                        transition-all
                        duration-500

                        group-hover:scale-[1.04]
                        group-hover:-rotate-1
                        group-hover:shadow-[0_18px_40px_rgba(37,99,235,0.22)]

                        sm:h-[160px]
                        sm:w-[160px]
                      "
                    >
                      <img
                        src="/veggo-logo.png"
                        alt="VegGo"
                        className="
                          w-[105px]
                          max-w-[70%]
                          object-contain
                          transition-transform
                          duration-500
                          group-hover:scale-105
                        "
                      />
                    </div>

                    {/* =========================
                        TITLE
                    ========================== */}

                    <h3
                      className="
                        mt-7
                        font-['Poppins']
                        text-[21px]
                        font-bold
                        tracking-[-0.5px]
                        text-[#182b3b]
                        sm:text-[23px]
                      "
                    >
                      {app.title}
                    </h3>

                    {/* Blue line */}

                    <span
                      className="
                        mt-3
                        h-[3px]
                        w-7
                        rounded-full
                        bg-[#2563EB]

                        transition-all
                        duration-500

                        group-hover:w-11
                      "
                    />

                    {/* =========================
                        DESCRIPTION
                    ========================== */}

                    <p
                      className="
                        mt-4
                        max-w-[290px]
                        font-['DM_Sans']
                        text-[15px]
                        leading-6
                        text-[#63788c]

                        sm:text-base
                        sm:leading-7
                      "
                    >
                      {app.description}
                    </p>

                    {/* =========================
                        CTA
                    ========================== */}

                    <button
                      type="button"
                      className="
                        mt-auto
                        flex
                        items-center
                        gap-2

                        pt-7

                        font-['DM_Sans']
                        text-sm
                        font-semibold
                        text-[#2563EB]

                        transition-all
                        duration-300

                        hover:gap-3
                      "
                    >
                      {app.button}

                      <span
                        className="
                          flex
                          h-[19px]
                          w-[19px]
                          items-center
                          justify-center

                          rounded-full

                          bg-[#2563EB]

                          text-[10px]
                          font-bold
                          text-white

                          transition-transform
                          duration-300

                          group-hover:translate-x-1
                        "
                      >
                        →
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* =================================================
                MOBILE SLIDER DOTS
            ================================================= */}

            <div className="mt-6 flex items-center justify-center gap-2">
              {apps.map((app, index) => (
                <button
                  key={app.key}
                  type="button"
                  aria-label={`Show ${app.title}`}
                  onClick={() => setActiveMobileCard(index)}
                  className={`
                    ecosystem-dot
                    h-2
                    rounded-full

                    ${
                      activeMobileCard === index
                        ? "w-7 bg-[#2563EB]"
                        : "w-2 bg-[#d7e7f5] opacity-80"
                    }
                  `}
                />
              ))}
            </div>
          </div>

          {/* =========================
              BOTTOM TEXT
          ========================== */}

          <div
            className="
              ecosystem-bottom
              mt-14
              text-center
              sm:mt-16
            "
          >
            <p
              className="
                font-['DM_Sans']
                text-sm
                font-medium
                text-[#8999a8]
                sm:text-base
              "
            >
              <span className="font-semibold text-[#2563EB]">
                VegGo
              </span>{" "}
              — Better food. Better delivery. Better experiences.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default VegGoEcosystem;