export async function readJson<T = any>(req: Request): Promise<T> {
    try {
      return await req.json();
    } catch {
      throw new Response(JSON.stringify({ error: "JSON inválido" }), { status: 400 });
    }
  }
  
  export function jsonOk(data: any, status = 200) {
    return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
  }
  
  export function jsonErr(message: string, status = 400) {
    return new Response(JSON.stringify({ error: message }), { status, headers: { "Content-Type": "application/json" } });
  }
  