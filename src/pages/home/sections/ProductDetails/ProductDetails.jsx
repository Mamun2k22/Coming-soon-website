import React, { useEffect, useMemo, useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Slider from "react-slick";
import "./productDetails.css";
import { useLoaderData, useNavigate } from "react-router-dom";
import RelatedProduct from "../RelatedProduct";
import useCart from "../../../../hooks/useCart";
import { useUser } from "../../../../hooks/userContext";
import { useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import axios from "axios";
import useGuestCart from "../../../../hooks/useGuestCart";

/* ---------- small helpers ---------- */
const money = (n) => `৳ ${Number(n || 0).toLocaleString()}`;
const isHex = (s) =>
  typeof s === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s);

export default function ProductDetails() {
  const [activeTab, setActiveTab] = useState("description");
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const product = useLoaderData();
  const navigate = useNavigate();
  const [, refetchCart] = useCart();
  const { user } = useUser();
  const userId = user?.id;
  const { addItem: addGuestItem } = useGuestCart();

  const {
    _id,
    sku,
    productName,
    brand,
    price = 0,
    regularPrice = 0,
    discount = 0,
    // ratings = 0,
    status,
    stock,
    categoryName,
    details = "",
    longDetails = "",
    productImage = [],
    sizeWeight = [],
    color = [],
  } = product || {};

  useEffect(() => window.scrollTo(0, 0), []);

  /* ---------- derived state ---------- */
  const finalPrice = useMemo(
    () => Math.max(0, Number(price) - Number(discount || 0)),
    [price, discount]
  );

  // ✅ keep only sizes
const sizes = useMemo(() => {
  const list = Array.isArray(sizeWeight)
    ? sizeWeight
        .map((x) => x?.size)
        .filter(Boolean)
        .map((s) => String(s).trim())
        .filter(Boolean)
    : [];

  return [...new Set(list)]; // unique sizes
}, [sizeWeight]);
useEffect(() => {
  if (sizes.length === 1) {
    setSelectedSize(sizes[0]); // ✅ default auto selected
  }
  // যদি product change হলে আগের selection reset করতে চাও:
  if (sizes.length !== 1) {
    // single না হলে default set করবো না; user select করবে
    // চাইলে reset করতে পারো:
    // setSelectedSize(null);
  }
}, [_id, sizes]);


  // Additional info (specs) –> ডাইনামিক টেবিল
  const specs = useMemo(() => {
    const rows = [];
    if (brand) rows.push(["Brand", brand]);
    if (sku) rows.push(["SKU", sku]);
    if (categoryName) rows.push(["Category", categoryName]);
    if (typeof stock === "number")
      rows.push(["Stock", stock > 0 ? `${stock} pcs` : "Out of stock"]);
    if (status) rows.push(["Status", status.replace(/_/g, " ")]);
    if (sizes.length) rows.push(["Available Sizes", sizes.join(", ")]);
    // ✅ removed weights from specs
    if (Array.isArray(color) && color.length) {
      rows.push([
        "Colors",
        color.map((c, i) => (
          <span key={i} className="inline-flex items-center gap-1 mr-2">
            <span className="text-gray-700">{isHex(c) ? "" : c}</span>
            <span
              className="inline-block w-3.5 h-3.5 rounded-full border"
              title={c}
              style={{ background: c }}
            />
          </span>
        )),
      ]);
    }
    return rows;
  }, [brand, sku, categoryName, stock, status, sizes, color]);

  /* ---------- add to cart ---------- */
  const { mutate: addToCart } = useMutation({
    mutationFn: async (payload) => {
      const res = await axios.post(
        `${import.meta.env.VITE_APP_SERVER_URL}api/cart`,
        payload
      );
      return res.data;
    },
    onSuccess: () => {
      refetchCart();
      Swal.fire({
        icon: "success",
        title: "Added to Cart",
        text: "Product has been added to your cart!",
      });
    },
    onError: () =>
      toast.error("Failed to add product to cart. Please try again."),
  });

const ensureSelections = () => {
  // ✅ size validation only if multiple sizes
  if (sizes.length > 1 && !selectedSize) {
    toast.error("Please select a size");
    return false;
  }

  // ✅ if only one size, ensure it's set (safety)
  if (sizes.length === 1 && !selectedSize) {
    setSelectedSize(sizes[0]);
  }

  // color rule আগের মতোই থাকবে
  if (color.length > 0 && !selectedColor) {
    toast.error("Please select a color");
    return false;
  }

  return true;
};


  const handleAddToCart = () => {
    if (!ensureSelections()) return;

    if (userId) {
      addToCart({
        userId,
        productId: _id,
        quantity,
        selectedSize,
        selectedColor,
      });
      return;
    }

    addGuestItem({
      productId: _id,
      productName,
      productImage: productImage?.[0],
       price: Number(price || 0),
      quantity,
      selectedSize,
      selectedColor,
    });

    Swal.fire({ icon: "success", title: "Added to Cart" });
  };

  const handleBuyNowClick = () => {
    if (!ensureSelections()) return;

    const payload = {
      userId: userId || null,
      productId: _id,
      quantity,
      selectedSize,
      selectedColor,
      price: Number(price || 0),
      productImage,
      productName,
    };

    if (!userId) {
      addGuestItem({
        productId: _id,
        productName,
        productImage: productImage?.[0],
        price: Number(price || 0),
        quantity,
        selectedSize,
        selectedColor,
      });
    }

    navigate("/buy-checkout", {
      state: {
        productDetails: payload,
        isGuest: !userId,
      },
    });
  };

  /* ---------- UI helpers ---------- */
  const settings = {
    customPaging: (i) => (
      <a>
        <img
          className="w-full h-full object-cover"
          src={productImage[i]}
          alt={`Thumb ${i}`}
        />
      </a>
    ),
    dots: true,
    dotsClass: "slick-dots slick-thumb",
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <>
      <div className="py-0 md:py-10 lg:px-16 mt-5 lg:mx-0 mx-6">
        <div className="flex lg:gap-9 gap-0 product-details ">
          {/* Images */}
          {productImage?.length <= 1 ? (
            <div className="w-full max-w-xl mx-auto mb-8 p-4 bg-white rounded-xl shadow-md">
              <img
                className="w-full object-contain rounded-lg border p-2"
                src={productImage?.[0]}
                alt="Product"
              />
            </div>
          ) : (
            <div className="w-full sm:max-w-[85%] md:max-w-[60%] xl:max-w-[45%] mx-auto mb-8">
              <Slider {...settings}>
                {productImage.map((src, idx) => (
                  <div key={idx} className="px-2">
                    <img
                      className="w-full object-contain rounded-sm border border-gray-200 p-1 shadow-sm"
                      src={src}
                      alt={`Product ${idx}`}
                    />
                  </div>
                ))}
              </Slider>
            </div>
          )}

          {/* Right column */}
          <div className="w-full max-w-2xl">
            {/* Title + SKU */}
            <h2 className="text-xl lg:text-3xl font-semibold text-gray-900 leading-snug">
              {productName}
            </h2>
            {sku && (
              <p className="text-xs text-gray-500 mt-1">
                SKU:{" "}
                <span className="font-medium text-gray-700">{sku}</span>
              </p>
            )}

            {/* Rating */}
            {/* <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) =>
                  i < Math.round(ratings || 0) ? (
                    <FaStar key={i} />
                  ) : (
                    <FaRegStar key={i} />
                  )
                )}
              </div>
              <p className="text-gray-500 text-sm ml-1">
                {Number(ratings || 0).toFixed(1)} rating
              </p>
            </div> */}

      {/* Price */}
<div className="flex items-center gap-4 mt-3">
  {/* ✅ Regular price (always from DB) */}
  {/* <span className="text-lg font-semibold text-gray-400 line-through">
    {money(regularPrice)}
  </span> */}

  {/* ✅ Selling price (always from DB) */}
  <span className="text-2xl font-bold text-black">
    {money(price)}
  </span>
</div>


            {/* Colors */}
            {Array.isArray(color) && color.length > 0 && (
              <div className="mt-5">
                <p className="font-medium text-gray-700">Select Color:</p>
                <div className="flex items-center mt-2 gap-3">
                  {color.map((c, i) => (
                    <div key={i} className="relative group">
                      <button
                        className={`w-6 h-6 rounded-full border border-gray-400 transition ${
                          selectedColor === c ? "ring-2 ring-blue-500" : ""
                        }`}
                        style={{ backgroundColor: c }}
                        onClick={() => setSelectedColor(c)}
                        title={c}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Short description */}
            {details && (
              <p className="text-sm text-gray-800 mt-4 leading-relaxed hidden sm:block">
                {details}
              </p>
            )}

            {/* Category */}
            {categoryName && (
              <div className="mt-4">
                <span className="text-sm font-medium text-gray-700">
                  Category:{" "}
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {categoryName}
                </span>
              </div>
            )}

            {/* ✅ Size only */}
        {/* ✅ Size only show when multiple */}
{sizes.length > 1 ? (
  <div className="mt-5">
    <span className="text-sm font-medium text-gray-700">Select Size:</span>
    <div className="flex flex-wrap gap-2 mt-2">
      {sizes.map((sz) => (
        <button
          key={sz}
          onClick={() => setSelectedSize(sz)}
          className={`px-4 py-1 rounded border text-sm transition ${
            selectedSize === sz
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          {sz}
        </button>
      ))}
    </div>
  </div>
) : null}


            {/* Quantity + actions */}
          {/* Quantity + actions (✅ Mobile optimized) */}
<div className="mt-6">
  <div className="grid grid-cols-1 sm:grid-cols-[auto,1fr] gap-3 sm:items-center">
    {/* Quantity */}
    <div className="inline-flex items-center justify-between border rounded-lg overflow-hidden w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
        className="w-16 h-10 flex items-center justify-center bg-gray-100 text-lg font-bold"
        aria-label="Decrease quantity"
      >
        -
      </button>

      <input
        type="number"
        value={quantity}
        onChange={(e) =>
          setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
        }
        className="w-14 h-10 text-center outline-none border-x"
        inputMode="numeric"
        min={1}
      />

      <button
        type="button"
        onClick={() => setQuantity((q) => q + 1)}
        className="w-16 h-10 flex items-center justify-center bg-gray-100 text-lg font-bold"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>

    {/* Buttons */}
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-2.5 rounded-lg"
      >
        Add to Cart
      </button>

      <button
        type="button"
        onClick={handleBuyNowClick}
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2.5 rounded-lg"
      >
        Buy Now
      </button>
    </div>
  </div>
</div>

          </div>
        </div>

        {/* Tabs */}
        <div className="w-full border rounded-2xl p-5 mt-8 shadow-sm bg-white">
          <div className="flex flex-wrap border-b">
            {["description", "additional", "vendor"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm md:text-base font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "border-b-2 border-green-600 text-green-600"
                    : "text-gray-500 hover:text-green-600"
                } capitalize`}
              >
                {tab === "description"
                  ? "Description"
                  : tab === "additional"
                  ? "Additional info"
                  : tab === "vendor"
                  ? "Vendor"
                  : "Reviews (3)"}
              </button>
            ))}
          </div>

          <div className="py-6 text-gray-700 text-sm md:text-base leading-6">
            {activeTab === "description" && (
              <>
                {longDetails ? (
                  <p className="mb-4">{longDetails}</p>
                ) : (
                  <p className="mb-4 text-gray-500">
                    No additional description.
                  </p>
                )}
                {specs.length ? (
                  <ul className="list-disc ml-6 space-y-1 text-sm">
                    {specs.slice(0, 4).map(([k, v], i) => (
                      <li key={i}>
                        <strong>{k}:</strong>{" "}
                        {Array.isArray(v) ? v : <span>{v}</span>}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            )}

            {activeTab === "additional" &&
              (specs.length ? (
                <div className="overflow-x-auto">
                  <table className="min-w-[420px] w-full border rounded-md">
                    <tbody>
                      {specs.map(([label, value], i) => (
                        <tr key={i} className="border-b last:border-0">
                          <th className="w-48 text-left bg-gray-50 px-3 py-2 font-medium">
                            {label}
                          </th>
                          <td className="px-3 py-2">
                            {Array.isArray(value) ? value : <span>{value}</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500">No additional information.</p>
              ))}

            {activeTab === "vendor" && (
              <div>
                <h4 className="font-semibold mb-2">Vendor Information</h4>
                <p className="mb-2">Sold By: Farmiaan</p>
                <p className="mb-2">Country: Bangladesh</p>
                <p className="mb-2">Contact: info@arshiglobal.com</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div>
        <RelatedProduct categoryName={categoryName} excludeId={_id} />
        <ToastContainer />
      </div>
    </>
  );
}



// import React, { useEffect, useMemo, useState } from "react";
// import { FaStar, FaRegStar } from "react-icons/fa";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Slider from "react-slick";
// import "./productDetails.css";
// import { useLoaderData, useNavigate } from "react-router-dom";
// import RelatedProduct from "../RelatedProduct";
// import useCart from "../../../../hooks/useCart";
// import { useUser } from "../../../../hooks/userContext";
// import { useMutation } from "@tanstack/react-query";
// import Swal from "sweetalert2";
// import axios from "axios";
// import useGuestCart from "../../../../hooks/useGuestCart";

// /* ---------- small helpers ---------- */
// const money = (n) => `৳ ${Number(n || 0).toLocaleString()}`;
// const isHex = (s) =>
//   typeof s === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s);

// export default function ProductDetails() {
//   const [activeTab, setActiveTab] = useState("description");
//   const [selectedSize, setSelectedSize] = useState(null);
//   const [selectedColor, setSelectedColor] = useState(null);
//   const [quantity, setQuantity] = useState(1);

//   const product = useLoaderData();
//   const navigate = useNavigate();
//   const [, refetchCart] = useCart();
//   const { user } = useUser();
//   const userId = user?.id;
//   const { addItem: addGuestItem } = useGuestCart();

//   const {
//     _id,
//     sku,
//     productName,
//     brand,
//     price = 0,
//     regularPrice = 0,
//     discount = 0,
//     // ratings = 0,
//     status,
//     stock,
//     categoryName,
//     details = "",
//     longDetails = "",
//     productImage = [],
//     sizeWeight = [],
//     color = [],
//   } = product || {};

//   useEffect(() => window.scrollTo(0, 0), []);

//   /* ---------- derived state ---------- */
//   const finalPrice = useMemo(
//     () => Math.max(0, Number(price) - Number(discount || 0)),
//     [price, discount]
//   );

//   // ✅ keep only sizes
//   const sizes = useMemo(
//     () =>
//       Array.isArray(sizeWeight)
//         ? sizeWeight.filter((x) => x?.size).map((x) => x.size)
//         : [],
//     [sizeWeight]
//   );

//   // Additional info (specs) –> ডাইনামিক টেবিল
//   const specs = useMemo(() => {
//     const rows = [];
//     if (brand) rows.push(["Brand", brand]);
//     if (sku) rows.push(["SKU", sku]);
//     if (categoryName) rows.push(["Category", categoryName]);
//     if (typeof stock === "number")
//       rows.push(["Stock", stock > 0 ? `${stock} pcs` : "Out of stock"]);
//     if (status) rows.push(["Status", status.replace(/_/g, " ")]);
//     if (sizes.length) rows.push(["Available Sizes", sizes.join(", ")]);
//     // ✅ removed weights from specs
//     if (Array.isArray(color) && color.length) {
//       rows.push([
//         "Colors",
//         color.map((c, i) => (
//           <span key={i} className="inline-flex items-center gap-1 mr-2">
//             <span className="text-gray-700">{isHex(c) ? "" : c}</span>
//             <span
//               className="inline-block w-3.5 h-3.5 rounded-full border"
//               title={c}
//               style={{ background: c }}
//             />
//           </span>
//         )),
//       ]);
//     }
//     return rows;
//   }, [brand, sku, categoryName, stock, status, sizes, color]);

//   /* ---------- add to cart ---------- */
//   const { mutate: addToCart } = useMutation({
//     mutationFn: async (payload) => {
//       const res = await axios.post(
//         `${import.meta.env.VITE_APP_SERVER_URL}api/cart`,
//         payload
//       );
//       return res.data;
//     },
//     onSuccess: () => {
//       refetchCart();
//       Swal.fire({
//         icon: "success",
//         title: "Added to Cart",
//         text: "Product has been added to your cart!",
//       });
//     },
//     onError: () =>
//       toast.error("Failed to add product to cart. Please try again."),
//   });

//   const ensureSelections = () => {
//     if (sizes.length > 0 && !selectedSize) {
//       toast.error("Please select a size");
//       return false;
//     }
//     // ✅ removed weight validation
//     if (color.length > 0 && !selectedColor) {
//       toast.error("Please select a color");
//       return false;
//     }
//     return true;
//   };

//   const handleAddToCart = () => {
//     if (!ensureSelections()) return;

//     if (userId) {
//       addToCart({
//         userId,
//         productId: _id,
//         quantity,
//         selectedSize,
//         selectedColor,
//       });
//       return;
//     }

//     addGuestItem({
//       productId: _id,
//       productName,
//       productImage: productImage?.[0],
//        price: Number(price || 0),
//       quantity,
//       selectedSize,
//       selectedColor,
//     });

//     Swal.fire({ icon: "success", title: "Added to Cart" });
//   };

//   const handleBuyNowClick = () => {
//     if (!ensureSelections()) return;

//     const payload = {
//       userId: userId || null,
//       productId: _id,
//       quantity,
//       selectedSize,
//       selectedColor,
//       price: Number(price || 0),
//       productImage,
//       productName,
//     };

//     if (!userId) {
//       addGuestItem({
//         productId: _id,
//         productName,
//         productImage: productImage?.[0],
//         price: Number(price || 0),
//         quantity,
//         selectedSize,
//         selectedColor,
//       });
//     }

//     navigate("/buy-checkout", {
//       state: {
//         productDetails: payload,
//         isGuest: !userId,
//       },
//     });
//   };

//   /* ---------- UI helpers ---------- */
//   const settings = {
//     customPaging: (i) => (
//       <a>
//         <img
//           className="w-full h-full object-cover"
//           src={productImage[i]}
//           alt={`Thumb ${i}`}
//         />
//       </a>
//     ),
//     dots: true,
//     dotsClass: "slick-dots slick-thumb",
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   };

//   return (
//     <>
//       <div className="py-0 md:py-10 lg:px-16 mt-5 lg:mx-0 mx-6">
//         <div className="flex lg:gap-9 gap-0 product-details ">
//           {/* Images */}
//           {productImage?.length <= 1 ? (
//             <div className="w-full max-w-xl mx-auto mb-8 p-4 bg-white rounded-xl shadow-md">
//               <img
//                 className="w-full object-contain rounded-lg border p-2"
//                 src={productImage?.[0]}
//                 alt="Product"
//               />
//             </div>
//           ) : (
//             <div className="w-full sm:max-w-[85%] md:max-w-[60%] xl:max-w-[45%] mx-auto mb-8">
//               <Slider {...settings}>
//                 {productImage.map((src, idx) => (
//                   <div key={idx} className="px-2">
//                     <img
//                       className="w-full object-contain rounded-sm border border-gray-200 p-1 shadow-sm"
//                       src={src}
//                       alt={`Product ${idx}`}
//                     />
//                   </div>
//                 ))}
//               </Slider>
//             </div>
//           )}

//           {/* Right column */}
//           <div className="w-full max-w-2xl">
//             {/* Title + SKU */}
//             <h2 className="text-xl lg:text-3xl font-semibold text-gray-900 leading-snug">
//               {productName}
//             </h2>
//             {sku && (
//               <p className="text-xs text-gray-500 mt-1">
//                 SKU:{" "}
//                 <span className="font-medium text-gray-700">{sku}</span>
//               </p>
//             )}

//             {/* Rating */}
//             {/* <div className="flex items-center gap-2 mt-3">
//               <div className="flex items-center text-yellow-400 text-sm">
//                 {[...Array(5)].map((_, i) =>
//                   i < Math.round(ratings || 0) ? (
//                     <FaStar key={i} />
//                   ) : (
//                     <FaRegStar key={i} />
//                   )
//                 )}
//               </div>
//               <p className="text-gray-500 text-sm ml-1">
//                 {Number(ratings || 0).toFixed(1)} rating
//               </p>
//             </div> */}

//       {/* Price */}
// <div className="flex items-center gap-4 mt-3">
//   {/* ✅ Regular price (always from DB) */}
//   <span className="text-lg font-semibold text-gray-400 line-through">
//     {money(regularPrice)}
//   </span>

//   {/* ✅ Selling price (always from DB) */}
//   <span className="text-2xl font-bold text-black">
//     {money(price)}
//   </span>
// </div>


//             {/* Colors */}
//             {Array.isArray(color) && color.length > 0 && (
//               <div className="mt-5">
//                 <p className="font-medium text-gray-700">Select Color:</p>
//                 <div className="flex items-center mt-2 gap-3">
//                   {color.map((c, i) => (
//                     <div key={i} className="relative group">
//                       <button
//                         className={`w-6 h-6 rounded-full border border-gray-400 transition ${
//                           selectedColor === c ? "ring-2 ring-blue-500" : ""
//                         }`}
//                         style={{ backgroundColor: c }}
//                         onClick={() => setSelectedColor(c)}
//                         title={c}
//                       />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Short description */}
//             {details && (
//               <p className="text-sm text-gray-800 mt-4 leading-relaxed hidden sm:block">
//                 {details}
//               </p>
//             )}

//             {/* Category */}
//             {categoryName && (
//               <div className="mt-4">
//                 <span className="text-sm font-medium text-gray-700">
//                   Category:{" "}
//                 </span>
//                 <span className="text-sm font-bold text-blue-600">
//                   {categoryName}
//                 </span>
//               </div>
//             )}

//             {/* ✅ Size only */}
//             {sizes.length ? (
//               <div className="mt-5">
//                 <span className="text-sm font-medium text-gray-700">
//                   Select Size:
//                 </span>
//                 <div className="flex flex-wrap gap-2 mt-2">
//                   {sizes.map((sz) => (
//                     <button
//                       key={sz}
//                       onClick={() => setSelectedSize(sz)}
//                       className={`px-4 py-1 rounded border text-sm transition ${
//                         selectedSize === sz
//                           ? "bg-blue-600 text-white"
//                           : "bg-white text-gray-700"
//                       }`}
//                     >
//                       {sz}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : null}

//             {/* Quantity + actions */}
//             <div className="mt-6 flex flex-col md:flex-row md:items-center gap-5">
//               <div className="flex border rounded overflow-hidden">
//                 <button
//                   onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                   className="w-10 h-10 flex items-center justify-center bg-gray-100 text-lg font-bold"
//                 >
//                   -
//                 </button>
//                 <input
//                   type="number"
//                   value={quantity}
//                   onChange={(e) =>
//                     setQuantity(Math.max(1, parseInt(e.target.value) || 1))
//                   }
//                   className="w-16 h-10 text-center border-x outline-none"
//                 />
//                 <button
//                   onClick={() => setQuantity((q) => q + 1)}
//                   className="w-10 h-10 flex items-center justify-center bg-gray-100 text-lg font-bold"
//                 >
//                   +
//                 </button>
//               </div>

//               <div className="flex gap-3 flex-wrap">
//                 <button
//                   onClick={handleAddToCart}
//                   className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-2 px-6 rounded"
//                 >
//                   Add to Cart
//                 </button>
//                 <button
//                   onClick={handleBuyNowClick}
//                   className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2 px-6 rounded"
//                 >
//                   Buy Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="w-full border rounded-2xl p-5 mt-8 shadow-sm bg-white">
//           <div className="flex flex-wrap border-b">
//             {["description", "additional", "vendor"].map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`px-4 py-2 text-sm md:text-base font-medium transition-all duration-300 ${
//                   activeTab === tab
//                     ? "border-b-2 border-green-600 text-green-600"
//                     : "text-gray-500 hover:text-green-600"
//                 } capitalize`}
//               >
//                 {tab === "description"
//                   ? "Description"
//                   : tab === "additional"
//                   ? "Additional info"
//                   : tab === "vendor"
//                   ? "Vendor"
//                   : "Reviews (3)"}
//               </button>
//             ))}
//           </div>

//           <div className="py-6 text-gray-700 text-sm md:text-base leading-6">
//             {activeTab === "description" && (
//               <>
//                 {longDetails ? (
//                   <p className="mb-4">{longDetails}</p>
//                 ) : (
//                   <p className="mb-4 text-gray-500">
//                     No additional description.
//                   </p>
//                 )}
//                 {specs.length ? (
//                   <ul className="list-disc ml-6 space-y-1 text-sm">
//                     {specs.slice(0, 4).map(([k, v], i) => (
//                       <li key={i}>
//                         <strong>{k}:</strong>{" "}
//                         {Array.isArray(v) ? v : <span>{v}</span>}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : null}
//               </>
//             )}

//             {activeTab === "additional" &&
//               (specs.length ? (
//                 <div className="overflow-x-auto">
//                   <table className="min-w-[420px] w-full border rounded-md">
//                     <tbody>
//                       {specs.map(([label, value], i) => (
//                         <tr key={i} className="border-b last:border-0">
//                           <th className="w-48 text-left bg-gray-50 px-3 py-2 font-medium">
//                             {label}
//                           </th>
//                           <td className="px-3 py-2">
//                             {Array.isArray(value) ? value : <span>{value}</span>}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               ) : (
//                 <p className="text-gray-500">No additional information.</p>
//               ))}

//             {activeTab === "vendor" && (
//               <div>
//                 <h4 className="font-semibold mb-2">Vendor Information</h4>
//                 <p className="mb-2">Sold By: Farmiaan</p>
//                 <p className="mb-2">Country: Bangladesh</p>
//                 <p className="mb-2">Contact: info@arshiglobal.com</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div>
//         <RelatedProduct categoryName={categoryName} excludeId={_id} />
//         <ToastContainer />
//       </div>
//     </>
//   );
// }
