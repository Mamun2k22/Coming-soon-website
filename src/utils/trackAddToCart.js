import { track } from "./pixel";

export const trackAddToCart = (product, qty = 1) => {
  // product can be pdata / product / product._raw etc.
  const p = product?._raw || product?.data || product || {};

  const id = p?._id || p?.id;
  const title = p?.title || p?.name;
  const price = Number(p?.current_price ?? p?.currentPrice ?? p?.price ?? 0);

  track("AddToCart", {
    content_name: title,
    content_ids: id ? [String(id)] : [],
    content_type: "product",
    value: Number(price * (qty || 1)),
    currency: "BDT",
    num_items: Number(qty || 1),
  });
};