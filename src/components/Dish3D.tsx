"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

const dishes = [
  { id: "burger", label: "Burger maison", src: asset("/models/burger.glb") },
  { id: "tarte", label: "Tarte du jour", src: asset("/models/tarte.glb") },
];

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & Record<string, unknown>;
    }
  }
}

export function Dish3D() {
  const [ready, setReady] = useState(false);
  const [dish, setDish] = useState(dishes[0]);

  useEffect(() => {
    import("@google/model-viewer").then(() => setReady(true));
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-sand to-cream ring-1 ring-line">
      <div className="aspect-square w-full">
        {ready ? (
          <model-viewer
            key={dish.id}
            src={dish.src}
            alt={`${dish.label} en 3D`}
            camera-controls=""
            auto-rotate=""
            ar=""
            ar-modes="webxr scene-viewer quick-look"
            shadow-intensity="1"
            touch-action="pan-y"
            style={{ width: "100%", height: "100%" }}
          >
            <button
              slot="ar-button"
              className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream shadow-lg"
            >
              Poser le plat sur ma table
            </button>
          </model-viewer>
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            Chargement du plat…
          </div>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {dishes.map((d) => (
          <button
            key={d.id}
            onClick={() => setDish(d)}
            className={`press rounded-full px-4 py-1.5 text-sm ${
              d.id === dish.id
                ? "bg-terra text-cream"
                : "bg-cream/90 text-ink ring-1 ring-line hover:bg-sand"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
