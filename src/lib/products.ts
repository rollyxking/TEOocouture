import { useQuery } from "@tanstack/react-query";
import { supabase } from "./supabase";
import { Product } from "../types";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      const { data, error } = await supabase
        .from("products").select("*").eq("published", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: Number(p.sale_price ?? p.regular_price),
        originalPrice: p.sale_price != null ? Number(p.regular_price) : undefined,
        image: p.images[0] ?? "/placeholder.svg",
        images: p.images.length ? p.images : ["/placeholder.svg"],
        category: "Ready-to-Wear",
        sizes: p.sizes,
        availability: p.stock > 0,
        rating: 0,
        reviews: [],
        isPopular: p.featured,
        isNew: Date.now() - Date.parse(p.created_at) < 14 * 864e5,
      }));
    },
  });
}
