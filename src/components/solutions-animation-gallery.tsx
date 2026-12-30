import { useEffect, useRef, useState } from "react";

export function SolutionsAnimationGallery() {
  const wrap = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(1100);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;

    const resize = () => {
      const width = node.clientWidth;
      if (!width) return;

      const columns = width > 1000 ? 4 : width > 560 ? 2 : 1;
      const rows = Math.ceil(12 / columns);
      const tileWidth = (width - 40 - (columns - 1) * 14) / columns;
      const headerHeight = width < 440 ? 110 : 76;
      const mainHeight = rows * (tileWidth + 26) + (rows - 1) * 18 + 28;
      setHeight(Math.ceil(headerHeight + mainHeight + 8));
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} className="w-full overflow-hidden">
      <iframe
        title="All twelve solution animations"
        src="/animations/solutions/all-12.html"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        className="block w-full border-0"
        style={{ height: `${height}px` }}
      />
    </div>
  );
}
