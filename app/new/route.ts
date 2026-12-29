import { salonDocument } from "../salon-document";

export const dynamic = "force-static";

export function GET() {
  return new Response(salonDocument(true), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
