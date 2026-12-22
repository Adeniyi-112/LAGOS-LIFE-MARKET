/**
 * Vatar reward-claim endpoint.
 *
 * Public route: POST /claim-reward-Vatar
 * Rewritten by vercel.json to this function.
 *
 * SECURITY: This endpoint intentionally does not grant rewards yet.
 * The supplied SDK notes describe purchaseId/productId callbacks, but do
 * not include Vatar's server-to-server verification contract or Lagos Life's
 * authorised reward-granting contract. Never trust a browser callback alone.
 */
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "METHOD_NOT_ALLOWED" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const purchaseId = typeof body.purchaseId === "string" ? body.purchaseId.trim() : "";
  const productId = typeof body.productId === "string" ? body.productId.trim() : "";

  if (!purchaseId || !productId || purchaseId.length > 200 || productId.length > 200) {
    return res.status(400).json({ ok: false, error: "INVALID_PURCHASE_DETAILS" });
  }

  // Do not return success or mark anything delivered until server-side
  // verification and an authorised Lagos Life reward adapter are implemented.
  return res.status(503).json({
    ok: false,
    error: "REWARD_DELIVERY_NOT_CONFIGURED",
    message: "Purchase verification and authorised reward delivery are not configured yet."
  });
};
