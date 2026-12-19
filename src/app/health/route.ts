/** Sonde de santé pour Docker / orchestrateur : ne dépend ni du backend ni de la session. */
export function GET() {
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
