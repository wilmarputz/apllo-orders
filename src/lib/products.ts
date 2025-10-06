import { supabaseService } from "@/lib/supabase";

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  price_cents: number;
  active: boolean;
  image_url: string | null;
};

export async function getActiveProducts(): Promise<ProductRow[]> {
  const sb = supabaseService();
  const { data, error } = await sb
    .from("products")
    .select("id,slug,name,description,price_cents,active,image_url")
    .eq("active", true);
  if (error) throw error;
  return data || [];
}

export async function getProductsMapBySlug(): Promise<Map<string, ProductRow>> {
  const rows = await getActiveProducts();
  const map = new Map<string, ProductRow>();
  rows.forEach((r) => map.set(r.slug, r));
  return map;
}
