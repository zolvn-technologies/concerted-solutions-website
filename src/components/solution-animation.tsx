import { useEffect, useRef, useState } from "react";

const MODEL_SIZE = 592;

const animationIndexes: Record<string, number> = {
  "strategic-advisory": 1,
  "digital-engineering-bim": 2,
  "reality-capture": 3,
  "geospatial-intelligence": 4,
  "project-cost-information-management": 5,
  "systems-data-integration": 6,
  "digital-twins": 7,
  "asset-management": 8,
  "smart-cities": 9,
  "smart-factories": 10,
  "analytics-ai-automation": 11,
  "high-performance-computing": 12,
};

export function SolutionAnimation({ slug, title }: { slug: string; title: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const index = animationIndexes[slug] ?? animationIndexes["strategic-advisory"];
  const animationSrc = slug === "reality-capture"
    ? "/animations/solutions/reality-capture.html"
    : `/animations/solutions/all-12.html?single=${index}`;

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;

    const resize = () => setScale(Math.min(1, node.clientWidth / MODEL_SIZE));
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[32rem] overflow-hidden">
      <iframe
        title={`${title} animation`}
        src={animationSrc}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        className="absolute left-0 top-0 h-[592px] w-[592px] max-w-none border-0"
        style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
      />
    </div>
  );
}
