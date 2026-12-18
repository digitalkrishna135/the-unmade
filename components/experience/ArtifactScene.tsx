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
    camera.position.set(0, 0, 8);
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    root.appendChild(renderer.domElement);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const coreGeometry = new THREE.IcosahedronGeometry(1.18, 5);
    const corePosition = coreGeometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < corePosition.count; i++) {
      const x = corePosition.getX(i), y = corePosition.getY(i), z = corePosition.getZ(i);
      const pulse = 1 + 0.16 * Math.sin(x * 4.8 + y * 2.3) * Math.cos(z * 4.1 - y * 3.2) + 0.055 * Math.sin(x * 10 + z * 8);
      corePosition.setXYZ(i, x * pulse, y * pulse, z * pulse);
    }
    corePosition.needsUpdate = true;
    coreGeometry.computeVertexNormals();
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xa94d32, roughness: 0.16, metalness: 0.82, clearcoat: 1,
      clearcoatRoughness: 0.08, iridescence: 0.9, iridescenceIOR: 1.55,
      iridescenceThicknessRange: [120, 720], reflectivity: 1,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    sculpture.add(core);

    const inner = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.48, 0.055, 180, 18, 2, 5),
      new THREE.MeshPhysicalMaterial({ color: 0xd9ff57, metalness: 0.86, roughness: 0.18, emissive: 0x28370a, emissiveIntensity: 0.24 })
    );
    inner.scale.setScalar(0.8);
    sculpture.add(inner);

    const haloMaterial = new THREE.MeshBasicMaterial({ color: 0xf1eee5, transparent: true, opacity: 0.58 });
    const halos: THREE.Mesh[] = [];
    [1.65, 1.92, 2.18].forEach((radius, index) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, index === 1 ? 0.009 : 0.004, 8, 220), haloMaterial.clone());
      ring.rotation.set(0.8 + index * 0.65, 0.25 + index * 0.4, -0.45 + index * 0.55);
      sculpture.add(ring);
      halos.push(ring);
    });

    const shardMaterial = new THREE.MeshPhysicalMaterial({ color: 0xe4a27a, metalness: 0.88, roughness: 0.2, clearcoat: 1 });
    const shards: THREE.Mesh[] = [];
    for (let i = 0; i < 9; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.12 + (i % 3) * 0.045, 0), shardMaterial);
      const angle = (i / 9) * Math.PI * 2;
      shard.position.set(Math.cos(angle) * (1.55 + (i % 2) * 0.32), Math.sin(angle * 1.7) * 1.4, Math.sin(angle) * 1.2);
      shard.rotation.set(angle, angle * 0.8, angle * 1.3);
      sculpture.add(shard);
      shards.push(shard);
    }

    const particleCount = 850;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: 0xe7d9c4, size: 0.012, transparent: true, opacity: 0.68, sizeAttenuation: true });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const keyLight = new THREE.PointLight(0xffc09a, 115, 22);
    keyLight.position.set(-3.5, 3.5, 4);
    scene.add(keyLight);
    const acidLight = new THREE.PointLight(0xd9ff57, 80, 18);
    acidLight.position.set(3.5, -2.5, 2.5);
    scene.add(acidLight);
    const rimLight = new THREE.PointLight(0x7e9cff, 55, 16);
    rimLight.position.set(0, 3, -4);
    scene.add(rimLight);
    scene.add(new THREE.AmbientLight(0xaaa3a0, 1.15));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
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

    const entrance = gsap.fromTo(sculpture.scale, { x: 0.01, y: 0.01, z: 0.01 }, {
      x: 1, y: 1, z: 1, duration: 2, ease: "elastic.out(1, 0.5)", delay: 0.25,
    });
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      if (!reduced) {
        pointer.x += (pointer.tx - pointer.x) * 0.035;
        pointer.y += (pointer.ty - pointer.y) * 0.035;
        sculpture.rotation.y = t * 0.13 + pointer.x * 0.24;
        sculpture.rotation.x = Math.sin(t * 0.22) * 0.12 - pointer.y * 0.2;
        sculpture.rotation.z = Math.sin(t * 0.16) * 0.08;
        core.rotation.y = t * 0.18;
        inner.rotation.x = t * 0.3;
        inner.rotation.y = -t * 0.22;
        halos.forEach((ring, index) => { ring.rotation.z += (index % 2 ? -1 : 1) * 0.0018; });
        shards.forEach((shard, index) => {
          shard.rotation.x += 0.002 + index * 0.00012;
          shard.rotation.y -= 0.003;
          shard.position.y += Math.sin(t * 0.8 + index) * 0.0009;
        });
        particles.rotation.y = t * 0.018;
        particles.rotation.x = Math.sin(t * 0.1) * 0.04;
        keyLight.position.x = -3.5 + Math.sin(t * 0.4) * 0.7;
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      entrance.kill();
      observer.disconnect();
      root.removeEventListener("pointermove", onPointer);
      coreGeometry.dispose(); coreMaterial.dispose();
      inner.geometry.dispose(); (inner.material as THREE.Material).dispose();
      halos.forEach((ring) => { ring.geometry.dispose(); (ring.material as THREE.Material).dispose(); });
      shards.forEach((shard) => shard.geometry.dispose());
      shardMaterial.dispose(); particleGeometry.dispose(); particleMaterial.dispose();
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return <div className="artifact-scene" ref={host} aria-label="An impossible copper and chrome sculpture surrounded by orbiting fragments" role="img" />;
}
