import gsap from "gsap";
import { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".hero__eyebrow", {
        opacity: 0,
        y: 10,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".hero__title span", {
        opacity: 0,
        y: 25,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero__sub", {
        opacity: 0,
        y: 15,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero__actions", {
        opacity: 0,
        y: 15,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });

      gsap.from(".hero__image-wrap", {
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform",
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);


  const title = "I build engineering systems that see, reason and think";


  return (
    <section className="hero" ref={heroRef}>

      <div className="hero__inner">


        {/* LEFT */}
        <div className="hero__copy">

          <div className="hero__eyebrow">
            AI • FULL STACK • ENGINEERING
          </div>


          <h1 className="hero__title">

            <span className="hero__name">
              I am Faiza Gull
            </span>


            <span className="hero__role">
              AI Web Developer
            </span>


            <br />


            {title.split(" ").map((word, i) => (
              <span key={i}>
                {word}&nbsp;
              </span>
            ))}


          </h1>


          <p className="hero__sub">

            I design and develop intelligent systems,
            scalable web applications, and AI-powered
            digital experiences that combine clean
            engineering with modern technology.

          </p>


<div className="hero__actions">
  <a href="#projects" className="btn btn--primary">
    View Work
  </a>

  <a href="#contact" className="btn btn--ghost">
    Contact
  </a>
</div>


        </div>



        {/* RIGHT IMAGE */}

        <div className="hero__graphic">

          <div className="hero__image-wrap">

            <img
              className="hero__image"
              src="faiza.jpeg"
              alt="Faiza Gull"
            />

          </div>

        </div>


      </div>



      <div className="hero__scroll-cue">

        Scroll

        <div className="hero__scroll-line"></div>

      </div>


    </section>
  );
}