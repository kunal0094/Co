import { useEffect, useState } from "react";

export default function getWinowSize() {
  const [width, SetWidth] = useState({
    width: window.innerWidth,
    higtht: window.innerHeight,
  });
  useEffect(() => {
    window.addEventListener("resize", () =>
      SetWidth({ width: window.innerWidth, higtht: window.innerHeight })
    );
  }, []);
  return width
}
