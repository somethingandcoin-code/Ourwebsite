import { useRef, useEffect, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const PLANE_SIZE = [2.4, 3.2];
const AUTOPLAY_UNITS_PER_SEC = 0.6;
const IDLE_TIMEOUT_MS = 3000;

// Deterministic scatter so each card floats at a unique x,y offset
const OFFSETS = [
  [0.0,  0.1], [-0.6, -0.3], [0.5, -0.2], [-0.3,  0.4],
  [0.2, -0.5], [-0.5,  0.2], [0.4,  0.3], [-0.1, -0.4],
];

function ImagePlane({ src, index, total, zSpacing, scrollRef, falloff }) {
  const texture = useTexture(src);
  const meshRef = useRef();
  const matRef = useRef();
  const [ox, oy] = OFFSETS[index % OFFSETS.length];

  useFrame(() => {
    const span = total * zSpacing;
    const raw = index * zSpacing - scrollRef.current;
    let wrapped = ((raw % span) + span) % span;
    if (wrapped > span / 2) wrapped -= span;

    meshRef.current.position.z = -wrapped;
    meshRef.current.position.x = ox;
    meshRef.current.position.y = oy;

    const distance = Math.abs(wrapped);
    const { near, far } = falloff;
    const fadeFar = 1 - THREE.MathUtils.smoothstep(distance, far * 0.6, far);
    const fadeNear = THREE.MathUtils.smoothstep(distance, near, near * 2);
    const opacity = THREE.MathUtils.clamp(fadeFar * fadeNear, 0, 1);

    // Shrink mesh as it gets closer than `near` — cancels perspective zoom
    // so planes never visually grow beyond their apparent size at the near threshold
    const scale = distance < near ? THREE.MathUtils.clamp(distance / near, 0, 1) : 1;
    meshRef.current.scale.set(scale, scale, 1);

    matRef.current.opacity = opacity;
    meshRef.current.visible = opacity > 0.01;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={PLANE_SIZE} />
      <meshBasicMaterial ref={matRef} map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

function Scene({ images, zSpacing, falloff, scrollRef, autoplayRef, speed }) {
  useFrame((_, delta) => {
    if (autoplayRef.current) {
      scrollRef.current += speed * AUTOPLAY_UNITS_PER_SEC * delta;
    }
  });

  return (
    <>
      <color attach="background" args={["#060606"]} />
      {images.map((img, i) => (
        <ImagePlane
          key={img.src + i}
          src={img.src}
          index={i}
          total={images.length}
          zSpacing={zSpacing}
          scrollRef={scrollRef}
          falloff={falloff}
        />
      ))}
    </>
  );
}

export default function InfiniteGallery({
  images,
  speed = 1,
  zSpacing = 3,
  visibleCount = 12,
  falloff = { near: 0.8, far: 14 },
  className = "",
}) {
  const scrollRef = useRef(0);
  const autoplayRef = useRef(true);
  const idleTimer = useRef(null);
  // Track last scroll position to detect resume — avoids cold snap
  const lastScrollRef = useRef(0);

  const registerInteraction = useCallback(() => {
    autoplayRef.current = false;
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      // Resume from current position at same speed — no cold snap
      lastScrollRef.current = scrollRef.current;
      autoplayRef.current = true;
    }, IDLE_TIMEOUT_MS);
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      // Ignore zero-delta events (passive fires on page load in some browsers)
      if (e.deltaY === 0) return;
      scrollRef.current += e.deltaY * 0.01 * speed;
      registerInteraction();
    };

    const handleKey = (e) => {
      if (["ArrowRight", "ArrowDown"].includes(e.key)) {
        scrollRef.current += zSpacing * 0.5 * speed;
        registerInteraction();
      }
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
        scrollRef.current -= zSpacing * 0.5 * speed;
        registerInteraction();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const handleTouchMove = (e) => {
      const dy = touchStartY - e.touches[0].clientY;
      // Ignore sub-pixel touch noise
      if (Math.abs(dy) < 1) return;
      scrollRef.current += dy * 0.02 * speed;
      touchStartY = e.touches[0].clientY;
      registerInteraction();
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKey);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Don't start the idle timer here — autoplay begins immediately on mount
    // (avoids StrictMode double-invoke restarting the countdown)
    autoplayRef.current = true;

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      clearTimeout(idleTimer.current);
    };
  // Only re-run if speed or zSpacing changes — not registerInteraction (stable ref)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed, zSpacing]);

  const activeImages =
    visibleCount && images.length > visibleCount
      ? images.slice(0, visibleCount)
      : images;

  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 6], fov: 42 }}>
        <Scene
          images={activeImages}
          zSpacing={zSpacing}
          falloff={falloff}
          scrollRef={scrollRef}
          autoplayRef={autoplayRef}
          speed={speed}
        />
      </Canvas>
    </div>
  );
}
