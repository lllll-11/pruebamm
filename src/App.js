import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const chars = useRef([]);
  const container = useRef(null);

  useEffect(() => {
    // 🎬 INTRO tipo Apple
    const intro = gsap.timeline({
      defaults: { ease: "power4.out" }
    });

    intro.fromTo(
      chars.current,
      {
        y: 120,
        opacity: 0,
        rotateX: -90,
        filter: "blur(12px)",
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        filter: "blur(0px)",
        duration: 1.3,
        stagger: 0.06,
      }
    );

    // 📜 SCROLL EFFECT
    gsap.to(chars.current, {
      scrollTrigger: {
        trigger: container.current,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
      y: -80,
      opacity: 0.4,
      stagger: 0.02,
    });

    // 🖱️ MOUSE REACTION
    const handleMouseMove = (e) => {
      chars.current.forEach((char) => {
        const rect = char.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);

        gsap.to(char, {
          x: dx * 0.05,
          y: dy * 0.05,
          duration: 0.3,
          ease: "power3.out",
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const text = "React + GSAP";

  return (
    <div className="page">
      <section className="spacer"></section>

      <section ref={container} className="hero">
        <h1 className="title">
          {text.split("").map((char, i) => (
            <span
              key={i}
              ref={(el) => (chars.current[i] = el)}
              className="char"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
      </section>

      <section className="spacer"></section>
    </div>
  );
}

export default App;
