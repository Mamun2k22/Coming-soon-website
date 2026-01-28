import { useQuery } from "@tanstack/react-query";
import { useUser } from "./userContext";
import axios from "axios";

const useCart = () => {
  const { user } = useUser();

  const { refetch, data: cart = [] } = useQuery({
    queryKey: ["cart", user?.id],
    queryFn: async () => {
      // ✅ just return empty instead of throwing
      if (!user?.id) return [];
      const res = await axios.get(`${import.meta.env.VITE_APP_SERVER_URL}api/cart?id=${user.id}`);
      return res.data.cartItems || [];
    },
    enabled: !!user?.id,
  });

  return [cart, refetch];
};

export default useCart;
