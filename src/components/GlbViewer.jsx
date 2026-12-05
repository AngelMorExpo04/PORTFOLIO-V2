import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function GlbViewer({ accent = '#38bdf8', lang = 'es' }) {
  const mountRef = useRef(null);
  const [shape, setShape] = useState('knot'); // 'knot' | 'ico'

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.5, 3.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(accent), 4.5, 12);
    rimLight.position.set(-3, 2, -2);
    scene.add(rimLight);

    const group = new THREE.Group();
    const geo =
      shape === 'knot'
        ? new THREE.TorusKnotGeometry(0.82, 0.24, 150, 24)
        : new THREE.IcosahedronGeometry(1.08, 2);

    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#14151a'),
      roughness: 0.25,
      metalness: 0.85,
    });
    const coreMesh = new THREE.Mesh(geo, coreMat);
    group.add(coreMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accent),
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const wireMesh = new THREE.Mesh(geo, wireMat);
    wireMesh.scale.setScalar(1.015);
    group.add(wireMesh);

    scene.add(group);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.8;
    controls.minDistance = 1.8;
    controls.maxDistance = 6.5;

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      geo.dispose();
      coreMat.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, [accent, shape]);

  return (
    <div className="glb-viewer-wrap">
      <div ref={mountRef} className="glb-canvas-host" />
      <div className="glb-overlay-bar">
        <span className="mono-tag">
          {lang === 'es'
            ? 'WEBGL 3D · ARRASTRA PARA ROTAR / RUEDA PARA ZOOM'
            : 'WEBGL 3D · DRAG TO ROTATE / SCROLL TO ZOOM'}
        </span>
        <div className="glb-switcher">
          <button
            type="button"
            className={`glb-switch-btn ${shape === 'knot' ? 'active' : ''}`}
            onClick={() => setShape('knot')}
          >
            Torus Knot
          </button>
          <button
            type="button"
            className={`glb-switch-btn ${shape === 'ico' ? 'active' : ''}`}
            onClick={() => setShape('ico')}
          >
            Icosahedron
          </button>
        </div>
      </div>
    </div>
  );
}
