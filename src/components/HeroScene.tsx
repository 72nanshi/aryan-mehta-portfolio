import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create Scene
    const scene = new THREE.Scene();

    // Create Camera (orthographic or perspective, perspective fits 3D floating nicely)
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 5;

    // Create Renderer with transparency
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Dynamic circle textures
    const createCircleTexture = (color: string, size = 64) => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Soft glowing particle
        const grad = ctx.createRadialGradient(
          size / 2,
          size / 2,
          0,
          size / 2,
          size / 2,
          size / 2
        );
        grad.addColorStop(0, color);
        grad.addColorStop(0.3, color.replace("1)", "0.3)"));
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      return new THREE.CanvasTexture(canvas);
    };

    // Particle Configuration
    const particleCount = 180;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const randomSpeeds = new Float32Array(particleCount);
    const particleSizes = new Float32Array(particleCount);

    // Create particles scattered in space
    for (let i = 0; i < particleCount; i++) {
      // Position x, y, z
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      randomSpeeds[i] = 0.2 + Math.random() * 0.8;
      particleSizes[i] = 0.5 + Math.random() * 1.5;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Custom Canvas Texture for smooth circle
    // Using accent color #7B5EA7 and a soft grey-white
    const accentTexture = createCircleTexture("rgba(123, 94, 167, 1)");
    const whiteTexture = createCircleTexture("rgba(240, 240, 240, 1)");

    // Since we want multiple colors, we'll create two particle systems
    // One for white/gray and one for accent purple
    const geometryAccent = new THREE.BufferGeometry();
    const geometryWhite = new THREE.BufferGeometry();

    const accentPositions: number[] = [];
    const whitePositions: number[] = [];
    const accentInitial: number[] = [];
    const whiteInitial: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      const px = positions[idx];
      const py = positions[idx + 1];
      const pz = positions[idx + 2];

      if (Math.random() > 0.75) {
        // 25% purple accent particles
        accentPositions.push(px, py, pz);
        accentInitial.push(px, py, pz);
      } else {
        // 75% subtle white particles
        whitePositions.push(px, py, pz);
        whiteInitial.push(px, py, pz);
      }
    }

    geometryAccent.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(accentPositions, 3)
    );
    geometryWhite.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(whitePositions, 3)
    );

    const materialAccent = new THREE.PointsMaterial({
      size: 0.12,
      map: accentTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const materialWhite = new THREE.PointsMaterial({
      size: 0.08,
      map: whiteTexture,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const pointsAccent = new THREE.Points(geometryAccent, materialAccent);
    const pointsWhite = new THREE.Points(geometryWhite, materialWhite);

    scene.add(pointsAccent);
    scene.add(pointsWhite);

    // Handle mouse tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (event: MouseEvent) => {
      // Map mouse position to -1 to 1 range
      mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation variables
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Gentle overall scene rotation influenced by mouse
      scene.rotation.y = mouse.x * 0.15;
      scene.rotation.x = -mouse.y * 0.15;

      // Animate individual points within buffer attributes for interactive floating wave feel
      const accentPosAttr = geometryAccent.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const whitePosAttr = geometryWhite.getAttribute(
        "position"
      ) as THREE.BufferAttribute;

      if (accentPosAttr) {
        const arr = accentPosAttr.array as Float32Array;
        for (let i = 0; i < arr.length / 3; i++) {
          const idx = i * 3;
          // Home coordinates
          const hx = accentInitial[idx];
          const hy = accentInitial[idx + 1];
          const hz = accentInitial[idx + 2];

          // Gentle orbital motion
          arr[idx] = hx + Math.sin(elapsedTime * 0.5 + i) * 0.2 + mouse.x * 0.4;
          arr[idx + 1] = hy + Math.cos(elapsedTime * 0.4 + i) * 0.2 + mouse.y * 0.4;
          arr[idx + 2] = hz + Math.sin(elapsedTime * 0.3 + i * 2) * 0.1;
        }
        accentPosAttr.needsUpdate = true;
      }

      if (whitePosAttr) {
        const arr = whitePosAttr.array as Float32Array;
        for (let i = 0; i < arr.length / 3; i++) {
          const idx = i * 3;
          const hx = whiteInitial[idx];
          const hy = whiteInitial[idx + 1];
          const hz = whiteInitial[idx + 2];

          arr[idx] = hx + Math.sin(elapsedTime * 0.3 + i) * 0.15 + mouse.x * 0.2;
          arr[idx + 1] = hy + Math.cos(elapsedTime * 0.5 + i) * 0.15 + mouse.y * 0.2;
          arr[idx + 2] = hz + Math.sin(elapsedTime * 0.2 + i * 0.5) * 0.1;
        }
        whitePosAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      scene.clear();
      renderer.dispose();
      geometryAccent.dispose();
      geometryWhite.dispose();
      materialAccent.dispose();
      materialWhite.dispose();
      accentTexture.dispose();
      whiteTexture.dispose();
    };
  }, [isMobile]);

  // If mobile, we degrade gracefully by not instantiating Three.js, leaving a clean background grid
  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      id="hero-three-canvas"
    />
  );
}
