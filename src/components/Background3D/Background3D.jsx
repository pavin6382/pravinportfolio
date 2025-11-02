import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Background3D({ videoUrl = null, visibleIds = [] }) {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const [shouldShowVideo, setShouldShowVideo] = React.useState(Boolean(videoUrl));

  useEffect(() => {
    if (!videoUrl) return;
    if (!visibleIds || visibleIds.length === 0) {
      setShouldShowVideo(true);
      return;
    }

    const onIntersect = (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setShouldShowVideo(true);
          return;
        }
      }
      setShouldShowVideo(false);
    };

    const io = new IntersectionObserver(onIntersect, { threshold: 0.25 });
    visibleIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    visibleIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight && el.getBoundingClientRect().bottom > 0) {
        setShouldShowVideo(true);
      }
    });

    return () => {
      try { io.disconnect(); } catch (e) {}
    };
  }, [videoUrl, visibleIds]);

  const useVideo = Boolean(videoUrl) && shouldShowVideo;

  useEffect(() => {
    if (useVideo) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    rendererRef.current = renderer;
    if (containerRef.current) containerRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry(5, 5, 5);
    const material = new THREE.MeshNormalMaterial({ wireframe: false });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    camera.position.z = 10;

    let mounted = true;
    function animate() {
      if (!mounted) return;
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    return () => {
      mounted = false;
      window.removeEventListener("resize", onResize);
      if (rendererRef.current) {
        const canvas = rendererRef.current.domElement;
        if (canvas && containerRef.current && containerRef.current.contains(canvas)) {
          containerRef.current.removeChild(canvas);
        }
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
    };
  }, [videoUrl]);

  // 🌈 Gradient background style
  const gradientStyle = {
    position: "fixed",
    inset: 0,
    zIndex: -2,
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #6a11cb 100%)",
  };

  if (useVideo) {
    return (
      <>
        {/* Gradient layer behind video */}
        <div style={gradientStyle} />

        {/* Video background */}
        <div
          ref={containerRef}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: -1,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      </>
    );
  }

  // Three.js fallback with gradient
  return (
    <>
      <div style={gradientStyle} />
      <div
        ref={containerRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
