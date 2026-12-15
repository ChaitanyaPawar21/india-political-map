// Lambert Conformal Conic, the projection family used for Survey of India maps. Output in km, y down.
const R = 6371, r = Math.PI / 180, [p1, p2, p0, l0] = [12.472944, 35.172806, 24, 80].map(v => v * r);
const t = p => Math.tan(Math.PI / 4 + p / 2);
const n = Math.log(Math.cos(p1) / Math.cos(p2)) / Math.log(t(p2) / t(p1));
const F = Math.cos(p1) * t(p1) ** n / n, rho = p => R * F / t(p) ** n;
export const project = (lon, lat) => { const q = rho(lat * r), a = n * (lon * r - l0); return [1300 + q * Math.sin(a), 1550 - (rho(p0) - q * Math.cos(a))]; };
