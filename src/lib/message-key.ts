/** Id in src/data → key in messages/*.json: "aesthetische-medizin" → "aesthetischeMedizin". */
export const messageKey = (id: string) => id.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
