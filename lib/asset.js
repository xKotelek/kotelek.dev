const ASSET_V = JSON.parse(process.env.NEXT_PUBLIC_ASSET_V || "{}");

export const asset = (path) => (ASSET_V[path] ? `${path}?v=${ASSET_V[path]}` : path);

