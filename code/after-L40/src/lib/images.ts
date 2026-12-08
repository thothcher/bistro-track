// The dish photos live on the Le Bistro API server. A dish only stores the path,
// for example "/images/coq-au-vin.jpg". (The CSP in vercel.json allows this one host.)
export const IMAGE_BASE = "https://srmsapi.stepacademy.ge";

export function imageSrc(path: string | null) {
  return path ? IMAGE_BASE + path : null;
}
