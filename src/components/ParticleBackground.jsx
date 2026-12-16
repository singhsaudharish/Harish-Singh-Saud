
import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];
    let width = 0;
    let height = 0;
    let isDark = true;

    const getTheme = () => {
      isDark =
        document.documentElement.getAttribute("data-theme") !== "light";
    };

    const updateTheme = () => {
      getTheme();
    };

    const observer = new MutationObserver(updateTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    getTheme();

    const colors = () => ({
      particle: isDark
        ? "100, 160, 255"
        : "45, 105, 210",
      line: isDark
        ? "110, 155, 255"
        : "65, 115, 200",
    });

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    };

    const createParticles = () => {
      const count = Math.min(
        110,
        Math.max(35, Math.floor((width * height) / 12000))
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.7,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.55 + 0.25,
      }));
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      const { particle, line } = colors();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Particle glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(${particle}, ${p.opacity * 0.12})`;
        ctx.fill();

        // Particle center
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(${particle}, ${p.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgba(${particle}, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Connecting network lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 135) {
            const opacity = (1 - distance / 135) * 0.3;

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            ctx.strokeStyle = `rgba(${line}, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      drawParticles();
      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMotionPreference = () => {
      cancelAnimationFrame(animationId);

      if (reducedMotion.matches) {
        drawParticles();
      } else {
        animate();
      }
    };

    handleMotionPreference();

    reducedMotion.addEventListener("change", handleMotionPreference);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
      reducedMotion.removeEventListener("change", handleMotionPreference);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="particle-background" aria-hidden="true">
      <div className="particle-glow particle-glow-one" />
      <div className="particle-glow particle-glow-two" />
      <div className="particle-glow particle-glow-three" />
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ParticleBackground;
