import { useLayoutEffect, useState } from "react";

/** Characters retain their final geometry; only visibility changes while typing. */
export function useHeroTypewriter(firstLineLength: number, totalCharacters: number) {
  const [visibleCharacters, setVisibleCharacters] = useState(totalCharacters);

  useLayoutEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let active = true;
    let count = 0;
    const complete = () => {
      clearTimeout(timer);
      if (active) setVisibleCharacters(totalCharacters);
    };
    const typeNext = () => {
      if (!active) return;
      count += 1;
      setVisibleCharacters(count);
      if (count < totalCharacters) timer = setTimeout(typeNext, count === firstLineLength ? 200 : 65);
    };
    const handlePreference = () => { if (preference.matches) complete(); };
    try {
      if (!preference.matches) {
        setVisibleCharacters(0);
        timer = setTimeout(typeNext, 100);
      }
      preference.addEventListener("change", handlePreference);
    } catch {
      complete();
    }
    return () => {
      active = false;
      clearTimeout(timer);
      preference.removeEventListener("change", handlePreference);
    };
  }, [firstLineLength, totalCharacters]);

  return visibleCharacters;
}
