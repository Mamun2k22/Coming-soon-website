import React from "react";

const OurGallery = () => {
  return (
    <div id="Gallery">
      <div class="bg-gradient-to-b from-yellow-50 to-white">
        <div class=" mx-auto px-4 py-8">
           {/* Title */}
      <div className="text-center">
        {/* Title */}
        <div className="text-center">
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-700 to-orange-800 text-3xl lg:text-[34px] font-bold font-quicksand transition-all duration-500 transform hover:scale-105">
          Our Gallery
        </h1>
        <div className="flex mt-2.5 justify-center">
          <div className="md:w-14 w-14 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-l-lg transform hover:scale-125 transition-all duration-500"></div>
          <div className="md:w-16 w-5 bg-gradient-to-r from-orange-400 to-yellow-400 transform hover:scale-125 transition-all duration-500"></div>
          <div className="md:w-16 w-10 bg-gradient-to-r from-yellow-500 to-orange-500 transform hover:scale-125 transition-all duration-500 rounded-r-lg"></div>
          
        </div>
      </div>
    
      </div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 md:mt-4 mt-3">
            <div class="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/zHLGt3vj/gram-bangla-for-website.png"
                alt="Nature"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h3 class="text-2xl font-bold text-white">Explore Nature</h3>
                  <p class="text-white">
                    Discover the beauty of the natural world
                  </p>
                </div>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://png.pngtree.com/thumb_back/fh260/background/20220102/pngtree-indian-cow-ghee-clarified-butter-organic-vegetarian-desi-photo-image_34944648.jpg"
                alt="Food"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">
                    Culinary Delights
                  </h4>
                </div>
              </div>
            </div>
            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/8gFcFMHF/Whats-App-Image-2025-02-14-at-21-57-37-8a2cfae5.jpg"
                alt="Technology"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">Farmiaan</h4>
                </div>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/xtFzfy7N/Whats-App-Image-2025-02-07-at-16-18-44-c03e0085.jpg"
                alt="Travel"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">
                    Farmiaan Cook
                  </h4>
                </div>
              </div>
            </div>
            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/dsxGSLfy/Whats-App-Image-2025-02-23-at-20-07-57-85d56f91.jpg"
                alt="Art"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">
                    Artistic Expressions
                  </h4>
                </div>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/8gFcFMHF/Whats-App-Image-2025-02-14-at-21-57-37-8a2cfae5.jpg"
                alt="Sport"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">Farmiaan Dairy</h4>
                </div>
              </div>
            </div>
            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/xtFzfy7N/Whats-App-Image-2025-02-07-at-16-18-44-c03e0085.jpg"
                alt="Sport"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">Farmiaan Primium Ghee</h4>
                </div>
              </div>
            </div>
            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/9mR5n1BV/Whats-App-Image-2025-02-23-at-20-07-57-e44ae421.jpg"
                alt="Sport"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">Farmiaan Fresh Ghee</h4>
                </div>
              </div>
            </div>
            <div class="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://i.ibb.co.com/twBsyXQt/Whats-App-Image-2025-02-15-at-22-57-33-5a606084.jpg"
                alt="Sport"
                class="w-full h-48 object-cover"
              />
              <div class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-4">
                  <h4 class="text-xl font-bold text-white">Farmiaan Quality Ghee</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurGallery;
