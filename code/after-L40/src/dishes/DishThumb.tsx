import { useState } from "react";
import { imageSrc } from "../lib/images";

// A small photo, or a grey tile. Real data: three dishes point to photos the server does not
// have (2026-12-06: /images/default-dish.jpg and /images/ffgfgfgfggf answer 404).
export function DishThumb({ path }: { path: string | null }) {
  const [broken, setBroken] = useState(false);
  const src = imageSrc(path);
  if (!src || broken)
    return <span className="size-9 shrink-0 rounded-md bg-muted" aria-hidden />;
  return (
    <img
      src={src}
      alt=""
      className="size-9 shrink-0 rounded-md object-cover"
      loading="lazy"
      onError={() => setBroken(true)}
    />
  );
}
