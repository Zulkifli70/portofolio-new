import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// App keeps the entry sequence mounted for this duration.
export const LOADING_DURATION = 4.5;
const EXIT_AT = LOADING_DURATION - 0.45;

export default function LoadingScreen() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce) {
        gsap.set(q(".loading-screen__top, .loading-screen__bottom, .loading-screen__art, .loading-screen__copy, .loading-screen__lobby"), {
          autoAlpha: 1,
        });
        gsap.set(q(".loading-screen__door--left"), { rotationY: -66 });
        gsap.set(q(".loading-screen__door--right"), { rotationY: 66 });
        gsap.set(q(".loading-screen__progress-fill"), { scaleX: 1 });
        gsap.to(root.current, {
          autoAlpha: 0,
          duration: 0.3,
          delay: LOADING_DURATION - 0.35,
        });
        return;
      }

      gsap
        .timeline()
        .to(q(".loading-screen__top, .loading-screen__bottom"), {
          autoAlpha: 1,
          duration: 0.35,
          ease: "power2.out",
        })
        .to(
          q(".loading-screen__progress-fill"),
          { scaleX: 1, duration: 1.8, ease: "power2.inOut" },
          0.2,
        )
        .to(
          q(".loading-screen__door--left"),
          { rotationY: -66, duration: 1.25, ease: "power4.inOut" },
          1.55,
        )
        .to(
          q(".loading-screen__door--right"),
          { rotationY: 66, duration: 1.25, ease: "power4.inOut" },
          1.55,
        )
        .to(
          q(".loading-screen__art"),
          { autoAlpha: 1, scale: 1, duration: 0.8, ease: "power2.out" },
          2.05,
        )
        .to(
          q(".loading-screen__copy"),
          { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out" },
          2.2,
        )
        .to(
          q(".loading-screen__lobby"),
          { autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" },
          2.75,
        )
        .to(
          q(".loading-screen__stage"),
          { scale: 1.12, duration: 0.9, ease: "power2.in" },
          3.35,
        )
        .to(
          q(".loading-screen__copy, .loading-screen__top, .loading-screen__bottom"),
          { autoAlpha: 0, duration: 0.2 },
          EXIT_AT - 0.2,
        )
        .to(
          root.current,
          { autoAlpha: 0, duration: 0.45, ease: "power2.inOut" },
          EXIT_AT,
        );
    },
    { scope: root },
  );

  return (
    <div
      className="loading-screen loading-screen--museum"
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Entering the portfolio gallery"
    >
      <div className="loading-screen__grain" aria-hidden="true" />
      <header className="loading-screen__top">
        <span>ZF / DIGITAL EXHIBITION</span>
        <span>PORTFOLIO — {new Date().getFullYear()}</span>
      </header>

      <section className="loading-screen__stage" aria-hidden="true">
        <div className="loading-screen__halo" />
        <div className="loading-screen__lobby loading-screen__lobby--left"><i /></div>
        <div className="loading-screen__lobby loading-screen__lobby--center"><i /></div>
        <div className="loading-screen__lobby loading-screen__lobby--right"><i /></div>
        <div className="loading-screen__art">
          <div className="loading-screen__frame">
            <div className="loading-screen__artwork">
              <div className="loading-screen__orb" />
              <div className="loading-screen__sculpture" />
              <span>FIG. 01</span>
            </div>
          </div>
          <span className="loading-screen__caption">A study in light &amp; form</span>
        </div>

        <div className="loading-screen__portal">
          <div className="loading-screen__capital loading-screen__capital--left" />
          <div className="loading-screen__capital loading-screen__capital--right" />
          <div className="loading-screen__lintel"><span>ZF · MMXXVI</span></div>
          <div className="loading-screen__pilaster loading-screen__pilaster--left"><i /><b /><i /></div>
          <div className="loading-screen__pilaster loading-screen__pilaster--right"><i /><b /><i /></div>
          <div className="loading-screen__door loading-screen__door--left">
            <div className="loading-screen__door-face">
              <div className="loading-screen__panel"><span>01</span></div>
              <div className="loading-screen__panel loading-screen__panel--lower"><span>ZF</span></div>
              <b className="loading-screen__knocker" />
            </div>
          </div>
          <div className="loading-screen__door loading-screen__door--right">
            <div className="loading-screen__door-face">
              <div className="loading-screen__panel"><span>02</span></div>
              <div className="loading-screen__panel loading-screen__panel--lower"><span>ART</span></div>
              <b className="loading-screen__knocker" />
            </div>
          </div>
          <div className="loading-screen__threshold" />
        </div>

        <div className="loading-screen__copy">
          <span className="loading-screen__kicker"><i /> THE GALLERY IS OPEN</span>
          <p className="loading-screen__name">Zulkifli<br /><em>Firdausi</em></p>
          <p className="loading-screen__role">Creative developer &amp; digital craftsperson</p>
        </div>
        <span className="loading-screen__side-note">SCROLL TO EXPLORE&nbsp; ↘</span>
      </section>

      <footer className="loading-screen__bottom">
        <div className="loading-screen__progress"><span className="loading-screen__progress-fill" /></div>
        <span>ENTERING THE EXHIBITION</span>
      </footer>
    </div>
  );
}
