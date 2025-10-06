import { z } from "zod";

/**
 * Municipios atendidos — mantenha sincronizado com ALLOWED_MUNICIPALITIES do .env
 * (usamos aqui para validar criação de endereço pelo usuário)
 */
export const municipalityEnum = z.enum(["Lisboa", "Cascais"]);

/** Item do pedido */
export const itemSchema = z.object({
  product_slug: z.string().min(1, "Produto inválido"),
  quantity: z.number().int().positive("Quantidade inválida"),
});

/**
 * Data de entrega enviada pelo client.
 * Agora o usuário escolhe apenas a DATA (sem hora).
 * Validamos string no formato YYYY-MM-DD; o backend normaliza a hora
 * para o meio da janela (ex.: ~16:30) de acordo com TZ.
 */
export const deliverySchema = z.object({
  iso: z
    .string()
    .min(10, "Data obrigatória")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Formato de data inválido (use YYYY-MM-DD)"),
});

/** Payload de criação de pedido (logado) */
export const createOrderSchema = z.object({
  address_id: z.string().uuid("Endereço inválido"),
  items: z.array(itemSchema).nonempty("Selecione ao menos 1 produto"),
  delivery: deliverySchema,
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type ItemInput = z.infer<typeof itemSchema>;
export type DeliveryInput = z.infer<typeof deliverySchema>;

/** Schema para criação de endereço do usuário (POST /api/me/addresses) */
export const addressCreateSchema = z.object({
  street: z.string().min(3, "Rua obrigatória"),
  postal_code: z.string().min(4, "Código postal inválido"),
  city: z.string().min(2, "Cidade obrigatória"),
  municipality: municipalityEnum,
  set_default: z.boolean().optional().default(false),
});

export type AddressCreateInput = z.infer<typeof addressCreateSchema>;
