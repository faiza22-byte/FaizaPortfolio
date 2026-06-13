import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Nav.css";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#work");
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navRef = useRef(null);

  // scroll glass effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // smooth scroll spy
  useEffect(() => {
    if (!isHome) return;

    const ids = LINKS.map(l => l.href.replace("#", ""));

    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(`#${id}`);
          }
        },
        {
          threshold: 0.6,
          rootMargin: "-80px 0px -40% 0px",
        }
      );

      obs.observe(el);
      return obs;
    }).filter(Boolean);

    return () => observers.forEach(o => o.disconnect());
  }, [isHome]);

  const handleScroll = (e, id) => {
  e.preventDefault();

  const el = document.getElementById(id);
  if (!el) return;

  const yOffset = -90; // adjust for navbar height
  const y =
    el.getBoundingClientRect().top +
    window.pageYOffset +
    yOffset;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });

  setActive(`#${id}`);
};

  return (
    <motion.header
      ref={navRef}
      className={`nav ${scrolled ? "nav--glass" : ""}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav__inner">

        {/* LOGO */}
        <div className="nav__logo">
          <span className="nav__logo-dot" />
          Faiza Gull
        </div>

        {/* LINKS */}
        <nav className="nav__links">
          {isHome ? (
            <>
              {/* ACTIVE PILL */}
              <motion.div
                className="nav__pill"
                layoutId="nav-pill"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                style={{
                  left:
                    document.querySelector(`[data-active="${active}"]`)
                      ?.offsetLeft || 0,
                  width:
                    document.querySelector(`[data-active="${active}"]`)
                      ?.offsetWidth || 0,
                }}
              />

              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-active={link.href}
                  className={`nav__link ${
                    active === link.href ? "active" : ""
                  }`}
                  onClick={(e) =>
                    handleScroll(e, link.href.replace("#", ""))
                  }
                >
                  {link.label}
                </a>
              ))}
            </>
          ) : (
            <Link to="/" className="nav__link">
              ← Back
            </Link>
          )}
        </nav>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="nav__cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Hire Me
        </motion.a>
      </div>
    </motion.header>
  );
}