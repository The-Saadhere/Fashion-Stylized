// Formats values the way Meta expects. The pixel hashes them (SHA-256) itself.
export function buildAdvancedMatching(o: {
  email?: string
  phone?: string
  name?: string
  city?: string
  postalCode?: string
}) {
  // 0318xxxxxxx -> 92318xxxxxxx (country code, digits only)
  const digits = (o.phone || "").replace(/\D/g, "")
  const ph = digits
    ? digits.startsWith("0") ? "92" + digits.slice(1) : digits
    : undefined

  const parts = (o.name || "").trim().toLowerCase().split(/\s+/).filter(Boolean)
  const fn = parts[0]
  const ln = parts.length > 1 ? parts[parts.length - 1] : undefined

  const data: Record<string, string | undefined> = {
    em: o.email?.trim().toLowerCase(),
    ph,
    fn,
    ln,
    ct: o.city?.trim().toLowerCase().replace(/[^a-z]/g, ""),
    zp: o.postalCode?.trim().replace(/\s/g, ""),
    country: "pk",
  }

  // drop empty values
  return Object.fromEntries(Object.entries(data).filter(([, v]) => v))
}