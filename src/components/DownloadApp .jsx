import React, { useEffect, useRef, useState } from "react";

const DownloadApp = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        /* =====================================================
           PHONE ENTRANCE
        ===================================================== */

        @keyframes downloadPhoneEnter {
          0% {
            opacity: 0;
            transform: translateY(100px);
          }

          65% {
            opacity: 1;
            transform: translateY(-5px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .download-phone-animation {
          opacity: 0;
        }

        .download-visible .download-phone-animation {
          animation:
            downloadPhoneEnter
            1200ms
            cubic-bezier(0.16, 1, 0.3, 1)
            forwards;
        }


        /* =====================================================
           LEFT CONTENT
           Starts AFTER phone
        ===================================================== */

        @keyframes downloadContentEnter {
          0% {
            opacity: 0;
            transform: translateY(22px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .download-heading-animation,
        .download-description-animation,
        .download-buttons-animation {
          opacity: 0;
        }

        .download-visible .download-heading-animation {
          animation:
            downloadContentEnter
            550ms
            cubic-bezier(0.16, 1, 0.3, 1)
            850ms
            forwards;
        }

        .download-visible .download-description-animation {
          animation:
            downloadContentEnter
            550ms
            cubic-bezier(0.16, 1, 0.3, 1)
            1000ms
            forwards;
        }

        .download-visible .download-buttons-animation {
          animation:
            downloadContentEnter
            550ms
            cubic-bezier(0.16, 1, 0.3, 1)
            1150ms
            forwards;
        }


        /* =====================================================
           PHONE LOGO
           ALWAYS VISIBLE
        ===================================================== */

        .download-phone-logo {
          opacity: 1 !important;
          visibility: visible !important;
        }


        /* =====================================================
           ACCESSIBILITY
        ===================================================== */

        @media (prefers-reduced-motion: reduce) {
          .download-phone-animation,
          .download-heading-animation,
          .download-description-animation,
          .download-buttons-animation {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className={`
          w-full
          bg-white
          px-3
          py-8
          sm:px-5
          sm:py-10
          md:px-6
          lg:px-8
          lg:py-12

          ${isVisible ? "download-visible" : ""}
        `}
      >
        <div
          className="
            relative
            mx-auto
            w-full
            max-w-[1250px]
            overflow-hidden
            rounded-[24px]
            border
            border-[#cfe1ff]
            bg-gradient-to-br
            from-white
            via-[#f9fbff]
            to-[#eef5ff]
            shadow-[0_10px_35px_rgba(37,99,235,0.06)]
            sm:rounded-[28px]
          "
        >
          {/* =====================================================
              BACKGROUND CIRCLES
          ====================================================== */}

          <div
            className="
              pointer-events-none
              absolute
              -right-[105px]
              top-[35px]
              h-[260px]
              w-[260px]
              rounded-full
              border
              border-[#d9e7ff]
              opacity-80
              sm:-right-[85px]
              sm:h-[310px]
              sm:w-[310px]
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -right-[165px]
              top-[165px]
              h-[360px]
              w-[360px]
              rounded-full
              border
              border-[#d9e7ff]
              opacity-60
              sm:-right-[130px]
              sm:h-[420px]
              sm:w-[420px]
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-[220px]
              left-[43%]
              h-[390px]
              w-[390px]
              rounded-full
              border
              border-[#d9e7ff]
              opacity-60
            "
          />

          {/* =====================================================
              MAIN CONTENT
          ====================================================== */}

          <div
            className="
              relative
              flex
              min-h-[480px]
              flex-col
              lg:min-h-[520px]
              lg:flex-row
            "
          >
            {/* =================================================
                LEFT CONTENT
            ================================================== */}

            <div
              className="
                relative
                z-10
                flex
                w-full
                flex-col
                items-center
                px-5
                pb-5
                pt-8
                text-center
                sm:px-8
                sm:pb-7
                sm:pt-9
                md:px-10
                lg:w-[64%]
                lg:items-start
                lg:justify-center
                lg:px-10
                lg:py-10
                lg:text-left
                xl:px-14
              "
            >
              {/* =================================================
                  HEADING
              ================================================== */}

              <h2
                className="
                  download-heading-animation
                  max-w-[610px]
                  font-['Poppins']
                  text-[32px]
                  font-bold
                  leading-[1.08]
                  tracking-tight
                  text-[#111827]
                  sm:text-[42px]
                  md:text-[46px]
                  lg:text-[48px]
                  xl:text-[52px]
                "
              >
                Download the app
                <br />

                <span className="text-[#2563eb]">
                  and order now!
                </span>
              </h2>

              {/* =================================================
                  DESCRIPTION
              ================================================== */}

              <p
                className="
                  download-description-animation
                  mt-4
                  max-w-[610px]
                  font-['DM_Sans']
                  text-[13px]
                  leading-5
                  text-[#526581]
                  sm:mt-5
                  sm:text-[15px]
                  sm:leading-6
                  lg:text-[16px]
                "
              >
                Discover delicious vegetarian food, order your favorites, and
                enjoy fast doorstep delivery with VegGo.
              </p>

              {/* =================================================
                  STORE BUTTONS
              ================================================== */}

              <div
                className="
                  download-buttons-animation
                  mt-6
                  flex
                  w-full
                  flex-col
                  items-center
                  gap-3
                  sm:mt-7
                  sm:flex-row
                  sm:justify-center
                  lg:w-auto
                  lg:justify-start
                "
              >
                {/* GOOGLE PLAY */}

                <a
                  href="#"
                  className="
                    flex
                    h-[52px]
                    w-[182px]
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    bg-[#111827]
                    px-3
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-lg
                    sm:h-[55px]
                    sm:w-[188px]
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.5 3.5L13.3 12L3.5 20.5C3.18 20.08 3 19.55 3 18.92V5.08C3 4.45 3.18 3.92 3.5 3.5Z"
                      fill="#34A853"
                    />

                    <path
                      d="M13.3 12L16.1 9.55L5.1 3.25C4.52 2.92 3.93 3.02 3.5 3.5L13.3 12Z"
                      fill="#4285F4"
                    />

                    <path
                      d="M13.3 12L16.1 14.45L5.1 20.75C4.52 21.08 3.93 20.98 3.5 20.5L13.3 12Z"
                      fill="#FBBC04"
                    />

                    <path
                      d="M16.1 9.55L20.2 11.9C20.86 12.28 20.86 12.72 20.2 13.1L16.1 15.45L13.3 12L16.1 9.55Z"
                      fill="#EA4335"
                    />
                  </svg>

                  <div className="text-left">
                    <p className="text-[8px] leading-none text-white/80">
                      GET IT ON
                    </p>

                    <p className="mt-1 font-['DM_Sans'] text-[14px] font-semibold leading-none text-white sm:text-[15px]">
                      Google Play
                    </p>
                  </div>
                </a>

                {/* APP STORE */}

                <a
                  href="#"
                  className="
                    flex
                    h-[52px]
                    w-[182px]
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    bg-[#111827]
                    px-3
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-lg
                    sm:h-[55px]
                    sm:w-[188px]
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 fill-white sm:h-7 sm:w-7"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.05 20.28C16.03 21.27 14.93 21.12 13.87 20.65C12.75 20.17 11.72 20.15 10.54 20.65C9.07 21.29 8.3 21.1 7.4 20.28C2.42 15.15 3.15 7.33 8.8 7.04C10.17 7.11 11.2 7.79 12.07 7.85C13.37 7.59 14.62 6.89 16.01 7C17.68 7.14 18.93 7.79 19.76 8.97C16.31 11.03 17.13 15.55 20.29 16.82C19.66 18.47 18.84 20.1 17.04 20.29L17.05 20.28ZM12 6.95C11.83 4.5 13.83 2.5 16.1 2.3C16.41 5.14 13.52 7.22 12 6.95Z" />
                  </svg>

                  <div className="text-left">
                    <p className="text-[8px] leading-none text-white/80">
                      Download on the
                    </p>

                    <p className="mt-1 font-['DM_Sans'] text-[14px] font-semibold leading-none text-white sm:text-[15px]">
                      App Store
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* =================================================
                DESKTOP PHONE
                DESIGN / POSITION UNCHANGED
            ================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                bottom-[-165px]
                right-[-5px]
                hidden
                h-[450px]
                w-[360px]
                lg:block
                xl:right-0
                xl:w-[395px]
              "
            >
              {/* ONLY THIS WRAPPER IS ANIMATED */}

              <div
                className="
                  download-phone-animation
                  absolute
                  inset-0
                "
              >
                <div
                  className="
                    absolute
                    bottom-0
                    left-1/2
                    h-[280px]
                    w-[260px]
                    -translate-x-1/2
                    rounded-[43px]
                    border-[7px]
                    border-[#111827]
                    bg-[#111827]
                    shadow-[0_18px_42px_rgba(15,23,42,0.14)]
                    xl:h-[460px]
                    xl:w-[280px]
                  "
                >
                  {/* LEFT BUTTON 1 */}

                  <div
                    className="
                      absolute
                      -left-[12px]
                      top-[128px]
                      h-[100px]
                      w-[4px]
                      rounded-l-md
                      bg-[#64748b]
                    "
                  />

                  {/* LEFT BUTTON 2 */}

                  <div
                    className="
                      absolute
                      -left-[12px]
                      top-[188px]
                      h-[45px]
                      w-[4px]
                      rounded-l-md
                      bg-[#64748b]
                    "
                  />

                  {/* RIGHT BUTTON */}

                  <div
                    className="
                      absolute
                      -right-[12px]
                      top-[158px]
                      h-[58px]
                      w-[4px]
                      rounded-r-md
                      bg-[#64748b]
                    "
                  />

                  {/* PHONE SCREEN */}

                  <div
                    className="
                      relative
                      h-full
                      w-full
                      overflow-hidden
                      rounded-[36px]
                      bg-white
                    "
                  >
                    {/* DYNAMIC ISLAND */}

                    <div
                      className="
                        absolute
                        left-1/2
                        top-0
                        z-20
                        h-[33px]
                        w-[120px]
                        -translate-x-1/2
                        rounded-b-[19px]
                        bg-[#111827]
                        xl:h-[36px]
                        xl:w-[130px]
                      "
                    />

                    {/* CAMERA */}

                    <div
                      className="
                        absolute
                        left-1/2
                        top-[4px]
                        z-30
                        h-[6px]
                        w-[6px]
                        -translate-x-1/2
                        rounded-full
                        bg-[#172033]
                      "
                    />

                    {/* VEGGO LOGO */}

                    <div
                      className="
                        download-phone-logo
                        absolute
                        inset-0
                        z-10
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <img
                        src="/veggo_blue_logo.png"
                        alt="VegGo"
                        className="
                          block
                          w-[150px]
                          max-w-none
                          object-contain
                          xl:w-[170px]
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                MOBILE PHONE
                SAME HALF PHONE DESIGN
            ================================================== */}

            <div
              className="
                relative
                mt-1
                flex
                h-[195px]
                w-full
                items-end
                justify-center
                lg:hidden
              "
            >
              {/* ONLY PHONE WRAPPER ANIMATES */}

              <div
                className="
                  download-phone-animation
                  relative
                  h-[240px]
                  w-[178px]
              translate-y-[70px]
                  rounded-[34px]
                  border-[6px]
                  border-[#111827]
                  bg-[#111827]
                  shadow-[0_16px_35px_rgba(15,23,42,0.15)]
                  sm:h-[270px]
                  sm:w-[198px]
                  sm:translate-y-[120px]
                    md:translate-y-[70px]
                "
              >
                <div
                  className="
                    relative
                    h-full
                    w-full
                    overflow-hidden
                    rounded-[28px]
                    bg-white
                    sm:rounded-[30px]
                  "
                >
                  {/* MOBILE DYNAMIC ISLAND */}

                  <div
                    className="
                      absolute
                      left-1/2
                      top-0
                      z-20
                      h-[25px]
                      w-[84px]
                      -translate-x-1/2
                      rounded-b-[15px]
                      bg-[#111827]
                      sm:h-[28px]
                      sm:w-[92px]
                    "
                  />

                  {/* MOBILE LOGO */}

                  <div
                    className="
                      download-phone-logo
                      absolute
                      inset-0
                      z-10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <img
                      src="/veggo_blue_logo.png"
                      alt="VegGo"
                      className="
                        block
                        w-[105px]
                        max-w-none
                        object-contain
                        sm:w-[120px]
                      "
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DownloadApp;