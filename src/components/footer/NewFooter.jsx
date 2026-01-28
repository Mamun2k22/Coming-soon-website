import { HiChevronRight } from "react-icons/hi";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom"; // ✅ add
import { HiLocationMarker, HiMail, HiPhone, HiCalendar } from "react-icons/hi";
import ChatWidget from "../ChatWidget";

const NewFooter = () => {
  const infoLinks = [
    { label: "About us", to: "/about" },
    { label: "Terms & condition", to: "/terms" },
    { label: "Privacy Policy", to: "/privacy" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <footer className="relative text-white px-6 md:px-16 py-10 font-poppins overflow-hidden mt-2 md:mt-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#086b24] to-[#142D24] " />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_60%)]" />

      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-3 relative">
        {/* Logo & Newsletter */}
        <div className="max-w-sm">
          <div className="flex items-center gap-2 text-2xl font-bold mb-4">
            <img src={logo} alt="Farmiaan" className="lg:h-16 h-14 w-auto" />
          </div>

          <p className="text-[15px] mb-4 text-gray-200/90 leading-relaxed">
            Farmiaan is a trust-based food brand that produces pure and natural products using traditional methods. Instead of modern industrial processing, we follow time-honored techniques to preserve the authentic taste and quality of earlier generations.

Farmiaan stands on taste, purity, and your trust.

Farmiaan — Taste the Tradition
          </p>
        </div>

        {/* Information */}
        <div className=" hidden sm:block">
          <h3 className="font-semibold text-lg mb-3">Information</h3>
          <ul className="space-y-2 text-sm text-gray-200">
            {infoLinks.map((item) => (
              <li key={item.to} className="flex items-center">
                <span className="flex text-lg mr-1">
                  <HiChevronRight />
                  <HiChevronRight className="-ml-3" />
                </span>

                {/* ✅ Link added */}
                <Link
                  to={item.to}
                  className="hover:text-white transition underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="max-w-sm">
          <h3 className="font-semibold text-lg mb-3">Contact info.</h3>
          <ul className="space-y-4 text-[15px] text-gray-200">
            <li className="flex gap-2 items-start">
              <HiLocationMarker className="text-2xl mt-0.5 shrink-0" />
              <span className="leading-relaxed break-words">
                <span className="block">Dharbila, Pabna, 6600</span>
              </span>
            </li>

            <li className="flex gap-2 items-center break-words">
              <HiMail className="shrink-0" />
              support@arshiglobal.com
            </li>

            <li className="flex gap-2 items-center">
              <HiPhone className="shrink-0" />
              +880 9613-755766
            </li>

            <li className="flex gap-2 items-center">
              <HiCalendar className="shrink-0" />
              Mon-Sat 9:00 - 5:00 Sun: Closed
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-gray-200 md:mt-10 md:pt-6 mt-4 text-center text-sm text-gray-300">
        <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-white/70">
            © Copyright 2026 <span className="font-semibold">Farmiaan</span> All
            Rights Reserved.
          </p>

          <div className="flex items-center gap-3">
            <span className="text-white/70 text-sm mr-1">Follow Us:</span>

            <a
              href="https://www.facebook.com/Farmiaan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/15 transition"
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 24 24"
                height="18"
                width="18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47062 14 5.5 16 5.5H17.5V2.1401C17.1743 2.09685 15.943 2 14.6429 2C11.9284 2 10 3.65686 10 6.69971V9.5H7V13.5H10V22H14V13.5Z"></path>
              </svg>
            </a>

            <a
              href="https://www.youtube.com/@Farmiaan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/15 transition"
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 24 24"
                height="18"
                width="18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12.2439 4C12.778 4.00294 14.1143 4.01586 15.5341 4.07273L16.0375 4.09468C17.467 4.16236 18.8953 4.27798 19.6037 4.4755C20.5486 4.74095 21.2913 5.5155 21.5423 6.49732C21.942 8.05641 21.992 11.0994 21.9982 11.8358L21.9991 11.9884L21.9991 11.9991C21.9991 11.9991 21.9991 12.0028 21.9991 12.0099L21.9982 12.1625C21.992 12.8989 21.942 15.9419 21.5423 17.501C21.2878 18.4864 20.5451 19.261 19.6037 19.5228C18.8953 19.7203 17.467 19.8359 16.0375 19.9036L15.5341 19.9255C14.1143 19.9824 12.778 19.9953 12.2439 19.9983L12.0095 19.9991L11.9991 19.9991C11.9991 19.9991 11.9956 19.9991 11.9887 19.9991L11.7545 19.9983C10.6241 19.9921 5.89772 19.941 4.39451 19.5228C3.4496 19.2573 2.70692 18.4828 2.45587 17.501C2.0562 15.9419 2.00624 12.8989 2 12.1625V11.8358C2.00624 11.0994 2.0562 8.05641 2.45587 6.49732C2.7104 5.51186 3.45308 4.73732 4.39451 4.4755C5.89772 4.05723 10.6241 4.00622 11.7545 4H12.2439ZM9.99911 8.49914V15.4991L15.99911 11.9991L9.99911 8.49914Z"></path>
              </svg>
            </a>
          </div>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full bg-sky-500/20 px-3 py-2 text-sky-200 hover:bg-sky-500/25"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-sky-500/25">
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </span>
            Back to top
          </a>
        </div>
      </div>

      <ChatWidget />
    </footer>
  );
};

export default NewFooter;
