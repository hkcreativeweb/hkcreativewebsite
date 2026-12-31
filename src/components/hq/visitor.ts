/** What the visitor is doing, shared by the page and the scene without re-rendering either. Kept apart from the 3D code so the page does not load it. */
export const visitor = { px: 0, py: 0, service: null as number | null, spin: 0 }
