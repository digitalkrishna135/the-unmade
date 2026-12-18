"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

export default function ArtifactScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      root.classList.add("webgl-unavailable");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    root.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.25, 5);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x9d4934,
      roughness: 0.2,
      metalness: 0.72,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      iridescence: 0.7,
      iridescenceIOR: 1.6,
      iridescenceThicknessRange: [100, 650],
    });
    const artifact = new THREE.Mesh(geometry, material);
    scene.add(artifact);

    const position = geometry.attributes.position as THREE.BufferAttribute;
    const base = position.array.slice() as Float32Array;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
      const wave = 1 + 0.12 * Math.sin(x * 4.2 + y * 3.1) * Math.cos(z * 4.7 - y * 2.2);
      position.setXYZ(i, x * wave, y * wave, z * wave);
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();

    const lightA = new THREE.PointLight(0xffc7a2, 95, 20);
    lightA.position.set(-3, 3, 4);
    scene.add(lightA);
    const lightB = new THREE.PointLight(0xd5f45b, 55, 18);
    lightB.position.set(3, -2, 2);
    scene.add(lightB);
    scene.add(new THREE.AmbientLight(0x8c8884, 1.4));

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.006, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0xeae4d8, transparent: true, opacity: 0.36 })
    );
    halo.rotation.set(1.1, 0.3, -0.4);
    scene.add(halo);

    const pointer = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    root.addEventListener("pointermove", onPointer);

    const resize = () => {
      const width = Math.max(1, root.clientWidth);
      const height = Math.max(1, root.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    resize();

    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);
      if (!reduced) {
        artifact.rotation.y += 0.0025;
        artifact.rotation.x += (pointer.y * 0.16 - artifact.rotation.x) * 0.025;
        artifact.rotation.z += (pointer.x * 0.12 - artifact.rotation.z) * 0.025;
        halo.rotation.z -= 0.0015;
      }
      renderer.render(scene, camera);
    };
    render();

    const entrance = gsap.fromTo(artifact.scale, { x: 0.01, y: 0.01, z: 0.01 }, {
      x: 1, y: 1, z: 1, duration: 1.8, ease: "elastic.out(1, 0.55)", delay: 0.2
    });

    return () => {
      cancelAnimationFrame(frame);
      entrance.kill();
      observer.disconnect();
      root.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      material.dispose();
      halo.geometry.dispose();
      (halo.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="artifact-scene" ref={host} aria-label="A slowly rotating impossible 3D object" role="img" />;
}
