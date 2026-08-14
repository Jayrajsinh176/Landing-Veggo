import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full bg-[#EFF6FF] text-[#1E3A5F]">
      <div className="mx-auto max-w-[1060px] px-5 pb-10 pt-8 sm:px-8 sm:pt-8 lg:px-0">

        {/* =========================
            VEGGO LOGO
            ========================= */}
        <a href="/" className="inline-block">
          <img
            src="/veggo_blue_logo.png"
            alt="VegGo"
            className="
              h-[200px]
              w-auto
              object-contain
              sm:h-[200px]
            "
          />
        </a>

        {/* =========================
            FOOTER CONTENT
            ========================= */}
        <div
          className="
            grid
            grid-cols-1
            gap-y-9
            border-t
            border-[#D6E5F7]
            pt-4
            sm:grid-cols-2
            sm:gap-x-8
            lg:grid-cols-[1fr_1fr_1fr_1fr_1.3fr]
            lg:gap-x-6
          "
        >

          {/* =========================
              FOR CUSTOMERS
              ========================= */}
          <div>
            <h3 className="mb-5 font-['Poppins'] text-[14px] font-semibold uppercase tracking-wide text-[#2563EB]">
              For Customers
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#restaurants"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Explore Restaurants
                </a>
              </li>

              <li>
                <a
                  href="#food"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Order Food
                </a>
              </li>

              <li>
                <a
                  href="#offers"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Offers & Deals
                </a>
              </li>

              <li>
                <a
                  href="#help"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Help & Support
                </a>
              </li>
            </ul>
          </div>

          {/* =========================
              FOR RESTAURANTS
              ========================= */}
          <div>
            <h3 className="mb-5 font-['Poppins'] text-[14px] font-semibold uppercase tracking-wide text-[#2563EB]">
              For Restaurants
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#restaurant-partner"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Partner With Us
                </a>
              </li>

              <li>
                <a
                  href="#restaurant-app"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Restaurant App
                </a>
              </li>

              <li>
                <a
                  href="#restaurant-growth"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Grow Your Business
                </a>
              </li>

              <li>
                <a
                  href="#restaurant-support"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Restaurant Support
                </a>
              </li>
            </ul>
          </div>

          {/* =========================
              FOR DELIVERY PARTNERS
              ========================= */}
          <div>
            <h3 className="mb-5 max-w-[150px] font-['Poppins'] text-[14px] font-semibold uppercase tracking-wide text-[#2563EB]">
              For Delivery Partners
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#rider-partner"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Become a Rider
                </a>
              </li>

              <li>
                <a
                  href="#rider-app"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Rider App
                </a>
              </li>

              <li>
                <a
                  href="#rider-earning"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Earnings
                </a>
              </li>

              <li>
                <a
                  href="#rider-support"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Rider Support
                </a>
              </li>
            </ul>
          </div>

          {/* =========================
              LEARN MORE
              ========================= */}
          <div>
            <h3 className="mb-5 font-['Poppins'] text-[14px] font-semibold uppercase tracking-wide text-[#2563EB]">
              Learn More
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#privacy"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Privacy
                </a>
              </li>

              <li>
                <a
                  href="#security"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Security
                </a>
              </li>

              <li>
                <a
                  href="#terms"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Terms of Service
                </a>
              </li>

              <li>
                <a
                  href="#help"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Help & Support
                </a>
              </li>

              <li>
                <a
                  href="#refund"
                  className="font-['Poppins'] text-[14px] leading-5 text-[#526B8C] transition-colors duration-200 hover:text-[#2563EB]"
                >
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          {/* =========================
              SOCIAL + APP BUTTONS
              ========================= */}
          <div>
            <h3 className="mb-5 font-['Poppins'] text-[14px] font-semibold uppercase tracking-wide text-[#2563EB]">
              Social Links
            </h3>

            {/* =========================
                SOCIAL ICONS
                ========================= */}
            <div className="mb-6 flex items-center gap-3">

              {/* INSTAGRAM */}
              <a
                href="#instagram"
                aria-label="Instagram"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-[#2563EB]
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[#2563EB]
                  hover:text-white
                "
              >
                <FaInstagram size={17} />
              </a>

              {/* FACEBOOK */}
              <a
                href="#facebook"
                aria-label="Facebook"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-[#2563EB]
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[#2563EB]
                  hover:text-white
                "
              >
                <FaFacebookF size={15} />
              </a>

            </div>

            {/* =========================
                APP BUTTONS
                ========================= */}
            <div className="flex flex-col gap-2.5">

              {/* APP STORE */}
              <a
                href="#app-store"
                aria-label="Download on the App Store"
                className="
                  flex
                  h-[48px]
                  w-full
                  max-w-[168px]
                  items-center
                  rounded-[14px]
                  bg-[#111827]
                  px-3
                  text-white
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[#0B1220]
                "
              >
                <FaApple className="mr-3 shrink-0 text-[25px] text-white" />

                <div className="min-w-0 leading-none">
                  <span className="block whitespace-nowrap font-['Poppins'] text-[8px] font-medium text-white/75">
                    Download on the
                  </span>

                  <span className="block whitespace-nowrap font-['Poppins'] text-[16px] font-semibold leading-5 text-white">
                    App Store
                  </span>
                </div>
              </a>

              {/* GOOGLE PLAY */}
              <a
                href="#google-play"
                aria-label="Get it on Google Play"
                className="
                  flex
                  h-[48px]
                  w-full
                  max-w-[168px]
                  items-center
                  rounded-[14px]
                  bg-[#111827]
                  px-3
                  text-white
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[#0B1220]
                "
              >
                <svg
                  className="mr-3 h-[22px] w-[22px] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.6 2.8C3.22 3.2 3 3.82 3 4.65V19.35C3 20.18 3.22 20.8 3.6 21.2L3.7 21.3L12.05 12.95V11.05L3.7 2.7L3.6 2.8Z"
                    fill="#00D639"
                  />

                  <path
                    d="M14.83 15.73L12.05 12.95V11.05L14.83 8.27L14.9 8.31L18.2 10.18C19.14 10.71 19.14 11.57 18.2 12.1L14.9 13.97L14.83 15.73Z"
                    fill="#FFD500"
                  />

                  <path
                    d="M14.9 8.31L12.05 11.05L3.6 2.8C3.99 2.39 4.63 2.34 5.35 2.75L14.9 8.31Z"
                    fill="#00A8FF"
                  />

                  <path
                    d="M14.9 15.69L5.35 21.25C4.63 21.66 3.99 21.61 3.6 21.2L12.05 12.95L14.9 15.69Z"
                    fill="#FF3B30"
                  />
                </svg>

                <div className="min-w-0 leading-none">
                  <span className="block whitespace-nowrap font-['Poppins'] text-[8px] font-medium text-white/75">
                    GET IT ON
                  </span>

                  <span className="block whitespace-nowrap font-['Poppins'] text-[16px] font-semibold leading-5 text-white">
                    Google Play
                  </span>
                </div>
              </a>

            </div>
          </div>
        </div>

        {/* =========================
            COPYRIGHT
            ========================= */}
        <div
          className="
            mt-10
            flex
            flex-col
            gap-3
            border-t
            border-[#D6E5F7]
            pt-5
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="font-['Poppins'] text-[12px] leading-4 text-[#6B82A0]">
            © 2026 VegGo™. All rights reserved.
          </p>

          <div className="flex items-center gap-4">

            <a
              href="#privacy"
              className="font-['Poppins'] text-[12px] leading-4 text-[#6B82A0] transition-colors duration-200 hover:text-[#2563EB]"
            >
              Privacy Policy
            </a>

            <a
              href="#terms"
              className="font-['Poppins'] text-[12px] leading-4 text-[#6B82A0] transition-colors duration-200 hover:text-[#2563EB]"
            >
              Terms of Service
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;