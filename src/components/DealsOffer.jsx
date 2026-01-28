import React from "react";

const DealsOffer = () => {
  return (
    <div className="mt-12">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600
 py-14 mb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {/* Card 1 */}
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white text-green-600 rounded-full p-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.1 0-2 .9-2 2h2m0 0h2a2 2 0 100-4h-1a2 2 0 00-2 2m0 0v2m0 4h.01M12 6v6m0 0l-3 3m3-3l3 3"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-white">Best Prices & Offers</h4>
              <p className="text-sm text-white">
                We prepared special discounts you on grocery products.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white text-green-600 rounded-full p-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582A7.5 7.5 0 1112 19.5V21m-8-1h8"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-white">100% Return Policy</h4>
              <p className="text-sm text-white">
                We prepared special discounts you on grocery products.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white text-green-600 rounded-full p-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-white">Support 24/7</h4>
              <p className="text-sm text-white">
                We prepared special discounts you on grocery products.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white text-green-600 rounded-full p-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 14l6-6m-6 0l6 6"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-white">Great Offer Daily Deal</h4>
              <p className="text-sm text-white">
                We prepared special discounts you on grocery products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealsOffer;
