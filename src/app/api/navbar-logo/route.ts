import { getLogoPng, logoPngHeaders } from "@/lib/logo-asset";

export async function GET() {
  return new Response(new Uint8Array(getLogoPng()), {
    headers: logoPngHeaders,
  });
}
