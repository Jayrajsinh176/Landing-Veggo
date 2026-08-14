import React, { useEffect, useRef, useState } from "react";

const FeatureCard = ({ image, title, animationClass = "" }) => {
  return (
    <div
      className={`
        feature-card-animation
        ${animationClass}

        flex 
        h-[140px] 
        w-[140px] 
        flex-col 
        items-center 
        justify-center 
        rounded-2xl 
        border 
        border-[#e5eef9] 
        bg-white 
        px-3 
        py-4 
        shadow-[0_8px_25px_rgba(0,0,0,0.08)] 
        transition-all 
        duration-300 
        hover:-translate-y-1 
        hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)] 
 
        sm:h-[150px] 
        sm:w-[150px]
      `}
    >
      <img
        src={image}
        alt=""
        className="mb-3 h-[70px] w-[70px] object-contain"
      />

      <span
        className="
          text-center 
          text-[15px] 
          font-semibold 
          leading-tight 
          text-[#52658a]
        "
      >
        {title}
      </span>
    </div>
  );
};

const Waiting = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  /* =====================================================
     REPLAY ANIMATION EVERY TIME SECTION ENTERS VIEW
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

  return (
    <>
      <style>{`
        /* =====================================================
           HEADING
        ===================================================== */

        @keyframes waitingHeadingIn {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .waiting-heading-animation {
          opacity: 0;
        }

        .waiting-visible .waiting-heading-animation {
          animation:
            waitingHeadingIn
            700ms
            cubic-bezier(0.16, 1, 0.3, 1)
            forwards;
        }

        /* =====================================================
           DESCRIPTION
        ===================================================== */

        @keyframes waitingDescriptionIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .waiting-description-animation {
          opacity: 0;
        }

        .waiting-visible .waiting-description-animation {
          animation:
            waitingDescriptionIn
            600ms
            cubic-bezier(0.16, 1, 0.3, 1)
            180ms
            forwards;
        }

        /* =====================================================
           PHONE + SCHEDULE CARD
           BOTH MOVE AS ONE GROUP
        ===================================================== */

        @keyframes waitingPhoneIn {
          0% {
            opacity: 0;
            transform: translateY(35px) scale(0.97);
          }

          65% {
            opacity: 1;
            transform: translateY(-3px) scale(1.01);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .waiting-phone-animation {
          opacity: 0;
          will-change: transform, opacity;
        }

        .waiting-visible .waiting-phone-animation {
          animation:
            waitingPhoneIn
            700ms
            cubic-bezier(0.16, 1, 0.3, 1)
            350ms
            forwards;
        }

        /* =====================================================
           FEATURE CARDS
        ===================================================== */

        @keyframes waitingCardIn {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.95);
          }

          70% {
            opacity: 1;
            transform: translateY(-2px) scale(1.01);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .feature-card-animation {
          opacity: 0;
          will-change: transform, opacity;
        }

        .waiting-visible .feature-card-animation {
          animation:
            waitingCardIn
            420ms
            cubic-bezier(0.16, 1, 0.3, 1)
            var(--feature-delay)
            forwards;
        }

        /* =====================================================
           DESKTOP FEATURE DELAYS
        ===================================================== */

        .desktop-feature-1 {
          --feature-delay: 950ms;
        }

        .desktop-feature-2 {
          --feature-delay: 1050ms;
        }

        .desktop-feature-3 {
          --feature-delay: 1150ms;
        }

        .desktop-feature-4 {
          --feature-delay: 1250ms;
        }

        .desktop-feature-5 {
          --feature-delay: 1350ms;
        }

        .desktop-feature-6 {
          --feature-delay: 1450ms;
        }

        /* =====================================================
           MOBILE FEATURE DELAYS
        ===================================================== */

        .feature-card-1 {
          --feature-delay: 950ms;
        }

        .feature-card-2 {
          --feature-delay: 1050ms;
        }

        .feature-card-3 {
          --feature-delay: 1150ms;
        }

        .feature-card-4 {
          --feature-delay: 1250ms;
        }

        .feature-card-5 {
          --feature-delay: 1350ms;
        }

        .feature-card-6 {
          --feature-delay: 1450ms;
        }

        /* =====================================================
           REDUCED MOTION
        ===================================================== */

        @media (prefers-reduced-motion: reduce) {
          .waiting-heading-animation,
          .waiting-description-animation,
          .waiting-phone-animation,
          .feature-card-animation {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        id="features"
        className={`
          w-full 
          overflow-hidden 
          bg-[#F0F7FF] 
          px-4 
          py-16 
 
          sm:px-6 
          sm:py-20 
 
          lg:px-8 
          lg:py-24

          ${isVisible ? "waiting-visible" : ""}
        `}
      >
        {/* =========================
            HEADING
        ========================= */}

        <div className="mx-auto max-w-4xl text-center">
          <h2
            className="
              waiting-heading-animation
              font-['Poppins']
              text-4xl
              font-bold
              leading-[1.08]
              text-[#2563EB]

              sm:text-5xl
              md:text-6xl
              lg:text-[64px]
            "
          >
            More reasons to
            <br />
            love VegGo
          </h2>

          <p
            className="
              waiting-description-animation
              mx-auto
              mt-6
              max-w-2xl
              text-base
              leading-relaxed
              text-[#52658a]

              sm:text-lg
              md:text-xl
              lg:text-2xl
            "
          >
            From mindful choices to memorable meals, VegGo brings
            <br className="hidden sm:block" />
            everything you need to make every order a little more special.
          </p>
        </div>

        {/* =====================================================
            DESKTOP / TABLET
        ===================================================== */}

        <div
          className="
            mx-auto
            mt-12
            hidden
            max-w-[1150px]
            items-center
            justify-center
            gap-5

            sm:flex

            lg:mt-16
            lg:gap-6
          "
        >
          {/* =================================================
              LEFT FEATURES
          ================================================= */}

          <div className="flex flex-col gap-5">
            {/* TOP ROW */}

            <div className="flex gap-5">
              <FeatureCard
                image="/healthy.avif"
                title="Healthy"
                animationClass="desktop-feature-1"
              />

              <FeatureCard
                image="/button.avif"
                title="Veg Mode"
                animationClass="desktop-feature-2"
              />
            </div>

            {/* BOTTOM ROW */}

            <div className="flex justify-center">
              <FeatureCard
                image="/plan.avif"
                title={
                  <>
                    Plan
                    <br />
                    a Party
                  </>
                }
                animationClass="desktop-feature-3"
              />
            </div>
          </div>

          {/* =================================================
              CENTER PHONE + SCHEDULE
              ONE ANIMATION
          ================================================= */}

          <div
            className="
              waiting-phone-animation
              relative
              flex
              shrink-0
              items-center
              justify-center
            "
          >
            {/* PHONE WITH BOTTOM FADE */}

            <img
              src="/mobile.avif"
              alt="VegGo App"
              className="
                h-[220px]
                w-auto
                object-contain

                md:h-[320px]

                lg:h-[320px]

                [mask-image:linear-gradient(to_bottom,black_55%,black_72%,transparent_100%)]
                [-webkit-mask-image:linear-gradient(to_bottom,black_55%,black_72%,transparent_100%)]
              "
            />

            {/* SCHEDULE CARD
                NO SEPARATE ANIMATION */}

            <div
              className="
                absolute
                left-1/2
                top-[58%]
                flex
                w-[210px]
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                gap-3
                rounded-3xl
                bg-white
                px-5
                py-5
                shadow-[0_10px_35px_rgba(0,0,0,0.10)]

                md:w-[225px]
              "
            >
              <img
                src="/scedule.avif"
                alt="Schedule"
                className="
                  h-12
                  w-12
                  shrink-0
                  object-contain
                "
              />

              <span
                className="
                  text-left
                  text-base
                  font-semibold
                  leading-tight
                  text-[#52658a]
                "
              >
                Schedule
                <br />
                your order
              </span>
            </div>
          </div>

          {/* =================================================
              RIGHT FEATURES
          ================================================= */}

          <div className="flex flex-col gap-5">
            {/* TOP ROW */}

            <div className="flex gap-5">
              <FeatureCard
                image="/gourment.avif"
                title="Gourmet"
                animationClass="desktop-feature-4"
              />

              <FeatureCard
                image="/offers.avif"
                title="Offers"
                animationClass="desktop-feature-5"
              />
            </div>

            {/* BOTTOM ROW */}

            <div className="flex justify-center">
              <FeatureCard
                image="/collection.avif"
                title="Collections"
                animationClass="desktop-feature-6"
              />
            </div>
          </div>
        </div>

        {/* =====================================================
            MOBILE
        ===================================================== */}

        <div
          className="
            mt-10
            flex
            flex-col
            items-center

            sm:hidden
          "
        >
          {/* =================================================
              PHONE + SCHEDULE
              ONE ANIMATION
          ================================================= */}

          <div
            className="
              waiting-phone-animation
              relative
              flex
              w-full
              items-center
              justify-center
            "
          >
            {/* PHONE WITH BOTTOM FADE */}

            <img
              src="/mobile.avif"
              alt="VegGo App"
              className="
                h-[330px]
                w-auto
                max-w-full
                object-contain

                [mask-image:linear-gradient(to_bottom,black_55%,black_72%,transparent_100%)]
                [-webkit-mask-image:linear-gradient(to_bottom,black_55%,black_72%,transparent_100%)]
              "
            />

            {/* SCHEDULE INSIDE PHONE
                NO SEPARATE ANIMATION */}

            <div
              className="
                absolute
                left-1/2
                top-[58%]
                flex
                w-[205px]
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                gap-3
                rounded-3xl
                bg-white
                px-4
                py-5
                shadow-[0_10px_35px_rgba(0,0,0,0.10)]
              "
            >
              <img
                src="/scedule.avif"
                alt="Schedule"
                className="
                  h-11
                  w-11
                  shrink-0
                  object-contain
                "
              />

              <span
                className="
                  text-left
                  text-[15px]
                  font-semibold
                  leading-tight
                  text-[#52658a]
                "
              >
                Schedule
                <br />
                your order
              </span>
            </div>
          </div>

          {/* =================================================
              MOBILE FEATURES
          ================================================= */}

          <div
            className="
              mt-6
              grid
              w-full
              max-w-[360px]
              grid-cols-2
              gap-4
            "
          >
            {/* ROW 1 */}

            <FeatureCard
              image="/healthy.avif"
              title="Healthy"
              animationClass="feature-card-1"
            />

            <FeatureCard
              image="/button.avif"
              title="Veg Mode"
              animationClass="feature-card-2"
            />

            {/* ROW 2 */}

            <FeatureCard
              image="/plan.avif"
              title={
                <>
                  Plan
                  <br />
                  a Party
                </>
              }
              animationClass="feature-card-3"
            />

            <FeatureCard
              image="/gourment.avif"
              title="Gourmet"
              animationClass="feature-card-4"
            />

            {/* ROW 3 */}

            <FeatureCard
              image="/offers.avif"
              title="Offers"
              animationClass="feature-card-5"
            />

            <FeatureCard
              image="/collection.avif"
              title="Collections"
              animationClass="feature-card-6"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Waiting;