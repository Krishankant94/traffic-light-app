import { useEffect, useState } from "react";

const Trafficflow = {
  R: { duration: 10000, next: "G" },
  G: { duration: 5000, next: "Y" },
  Y: { duration: 2000, next: "R" },
};

function useTrafficControl() {
  const [activeLight, setActiveLight] = useState("R");
  const [counter, setCounter] = useState(Trafficflow["R"].duration / 1000);

  useEffect(() => {
    const timerId = setTimeout(() => {
      const nextLight = Trafficflow[activeLight].next;
      setActiveLight(nextLight);
      setCounter(Trafficflow[nextLight].duration / 1000);
    }, Trafficflow[activeLight].duration);
    return () => {
      clearTimeout(timerId);
    };
  }, [activeLight]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCounter((prev) => prev>0?(prev - 1):0);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return { activeLight, counter };
}

export default useTrafficControl;
