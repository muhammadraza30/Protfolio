import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";

function ThreeBuddy({ onReady }: { onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let renderer: any;
    let frame = 0;
    let cleanup = () => {};
    const mount = async () => {
      try {
        const moduleUrl = "https://esm.sh/three@0.181.2";
        const THREE: any = await import(/* @vite-ignore */ moduleUrl);
        if (disposed || !host.current) return;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0, 5.4);
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(220, 220);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setClearColor(0x000000, 0);
        host.current.appendChild(renderer.domElement);
        scene.add(new THREE.HemisphereLight(0xfff4df, 0x6e4936, 2.2));
        const key = new THREE.DirectionalLight(0xffffff, 3.2);
        key.position.set(-3, 4, 5); scene.add(key);
        const rim = new THREE.PointLight(0xd98258, 2.2, 10);
        rim.position.set(3, 1, 3); scene.add(rim);

        const buddy = new THREE.Group(); scene.add(buddy);
        const clay = new THREE.MeshStandardMaterial({ color: 0xc66a42, roughness: .42, metalness: .04 });
        const cream = new THREE.MeshStandardMaterial({ color: 0xffe7c8, roughness: .56 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x29271f, roughness: .35 });
        const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const body = new THREE.Mesh(new THREE.SphereGeometry(.76, 48, 48), clay);
        body.scale.set(.82, 1.02, .66); body.position.y = -.12; buddy.add(body);
        const belly = new THREE.Mesh(new THREE.SphereGeometry(.48, 40, 40), cream);
        belly.scale.set(.9, .78, .22); belly.position.set(0, -.26, .52); buddy.add(belly);
        const earGeo = new THREE.SphereGeometry(.2, 28, 28);
        const leftEar = new THREE.Mesh(earGeo, clay); leftEar.scale.set(.65, 1.18, .62); leftEar.position.set(-.51, .49, -.02); buddy.add(leftEar);
        const rightEar = leftEar.clone(); rightEar.position.x = .51; buddy.add(rightEar);
        const eyeGeo = new THREE.SphereGeometry(.105, 24, 24);
        const leftEye = new THREE.Mesh(eyeGeo, dark); leftEye.position.set(-.22, .16, .61); buddy.add(leftEye);
        const rightEye = leftEye.clone(); rightEye.position.x = .22; buddy.add(rightEye);
        const glintGeo = new THREE.SphereGeometry(.032, 16, 16);
        const leftGlint = new THREE.Mesh(glintGeo, shine); leftGlint.position.set(-.245, .2, .69); buddy.add(leftGlint);
        const rightGlint = leftGlint.clone(); rightGlint.position.x = .195; buddy.add(rightGlint);
        const antenna = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .28, 5, 12), clay);
        antenna.position.set(0, .88, -.02); antenna.rotation.z = -.12; buddy.add(antenna);
        const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(.12, 24, 24), cream);
        antennaTip.position.set(-.035, 1.08, -.02); buddy.add(antennaTip);
        const armGeo = new THREE.CapsuleGeometry(.095, .25, 5, 16);
        const armL = new THREE.Mesh(armGeo, clay); armL.position.set(-.67, -.23, .05); armL.rotation.z = -.72; buddy.add(armL);
        const armR = armL.clone(); armR.position.x = .67; armR.rotation.z = .72; buddy.add(armR);
        const footGeo = new THREE.SphereGeometry(.19, 24, 24);
        const footL = new THREE.Mesh(footGeo, cream); footL.scale.set(1.15, .7, 1); footL.position.set(-.28, -.79, .16); buddy.add(footL);
        const footR = footL.clone(); footR.position.x = .28; buddy.add(footR);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.02, .012, 8, 100), new THREE.MeshBasicMaterial({ color: 0xc66a42, transparent: true, opacity: .55 }));
        ring.rotation.x = 1.18; ring.position.y = -.12; buddy.add(ring);
        const shadow = new THREE.Mesh(new THREE.CircleGeometry(.7, 48), new THREE.MeshBasicMaterial({ color: 0x4b382d, transparent: true, opacity: .12 }));
        shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, -1.03, 0); shadow.scale.set(1.25, .42, 1); buddy.add(shadow);

        let targetX = 0, targetY = 0;
        const pointer = (event: PointerEvent) => {
          targetX = (event.clientX / window.innerWidth - .5) * .34;
          targetY = (event.clientY / window.innerHeight - .5) * .2;
        };
        window.addEventListener("pointermove", pointer, { passive: true });
        const resize = () => {
          if (!host.current || !renderer) return;
          const width = host.current.clientWidth || 220;
          const height = host.current.clientHeight || 220;
          renderer.setSize(width, height);
          camera.aspect = width / height; camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize); observer.observe(host.current);
        resize();
        const clock = new THREE.Clock();
        const animate = () => {
          if (disposed) return;
          frame = requestAnimationFrame(animate);
          const t = clock.getElapsedTime();
          buddy.position.y = Math.sin(t * 1.65) * .075;
          buddy.rotation.y += (targetX - buddy.rotation.y) * .035;
          buddy.rotation.x += (-targetY - buddy.rotation.x) * .035;
          buddy.rotation.z = Math.sin(t * .8) * .035;
          ring.rotation.z = t * .16;
          const blink = Math.pow(Math.max(0, Math.sin(t * .8 - 1.2)), 32);
          leftEye.scale.y = rightEye.scale.y = 1 - blink * .88;
          renderer.render(scene, camera);
        };
        animate();
        cleanup = () => { window.removeEventListener("pointermove", pointer); observer.disconnect(); cancelAnimationFrame(frame); renderer?.dispose(); renderer?.domElement?.remove(); scene.traverse((item: any) => { item.geometry?.dispose?.(); if (item.material) { if (Array.isArray(item.material)) item.material.forEach((m: any) => m.dispose?.()); else item.material.dispose?.(); } }); };
        onReady();
      } catch (error) {
        console.warn("3D companion could not load; using its fallback illustration.", error);
      }
    };
    mount();
    return () => { disposed = true; cleanup(); };
  }, [onReady]);
  return <div className="buddy-canvas" ref={host} aria-label="Animated 3D companion" />;
}

export default function Companion() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  return <div className="companion-widget">
    <div className="companion-label">{open ? "YOUR BUILD BUDDY" : "NEED A HAND?"}</div>
    <div className="companion-character">
      <ThreeBuddy onReady={markReady} />
      {!ready && <div className="buddy-fallback"><span className="buddy-eye left" /><span className="buddy-eye right" /><span className="buddy-mouth" /><i /></div>}
    </div>
    {open && <div className="companion-popover"><button className="companion-close" aria-label="Close companion" onClick={() => setOpen(false)}><X size={15} /></button><span className="eyebrow"><span className="eyebrow-dot" /> HEY THERE!</span><b>I’m Raza’s tiny build buddy.</b><p>Take a look around. The best way to know what I can do is to explore the projects.</p><a href="#work" onClick={() => setOpen(false)}>Explore the work ↗</a></div>}
    <button className="companion-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close build buddy" : "Open build buddy"}>{open ? <X size={17} /> : <MessageCircle size={17} />}</button>
  </div>;
}
