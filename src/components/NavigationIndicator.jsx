import { useLayoutEffect, useRef } from "react";

export function NavigationIndicator({ view }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const marker = ref.current, list = marker?.parentElement;
    if (!list) return;
    const update = () => {
      const tab = list.querySelector('[data-state="active"]');
      if (!tab) return;
      marker.style.width = `${tab.offsetWidth}px`;
      marker.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [view]);
  return <span ref={ref} className="navigation-indicator" aria-hidden="true" />;
}
