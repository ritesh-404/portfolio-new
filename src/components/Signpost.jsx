import { useEffect, useRef } from "react";
import * as THREE from "three";

const INK = "#10122b";
const GREY = "#c9cbd6";

// One entry per board. `side` is the way the arrow points.
const BOARDS = [
  { label: "WORK", target: "work", color: "#ffd24a", side: 1, y: 1.55, turn: -0.22 },
  { label: "ABOUT", target: "about", color: "#3dd3ee", side: -1, y: 0.6, turn: 0.28 },
  { label: "CONTACT", target: "contact", color: "#ffafa5", side: 1, y: -0.35, turn: 0.12 },
  { label: "RESUME", target: "resume", color: "#b4dc19", side: -1, y: -1.3, turn: -0.16 },
];

function textTexture(label) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const g = canvas.getContext("2d");
  g.fillStyle = INK;
  g.font = "800 150px 'Bricolage Grotesque Variable', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(label, 512, 138);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// A flat-coloured solid with ink edges, so it reads like a drawing.
function solid(geometry, color, parts) {
  const face = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0 });
  const side = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color).multiplyScalar(0.55),
    transparent: true,
    opacity: 0,
  });
  const mesh = new THREE.Mesh(geometry, geometry.type === "ExtrudeGeometry" ? [face, side] : face);
  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, 30),
    new THREE.LineBasicMaterial({ color: "#ffffff" }),
  );
  mesh.add(line);
  parts.push({ face, side, line: line.material, color: new THREE.Color(color) });
  return mesh;
}

function arrow(side) {
  const shape = new THREE.Shape();
  const points = [[-1.35, -0.36], [0.95, -0.36], [1.45, 0], [0.95, 0.36], [-1.35, 0.36]];
  points.forEach(([x, y], i) => shape[i ? "lineTo" : "moveTo"](x * side, y));
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false });
  geometry.translate(0, 0, -0.08);
  return geometry;
}

export default function Signpost({ onPick }) {
  const holder = useRef(null);
  const pick = useRef(onPick);
  pick.current = onPick;

  useEffect(() => {
    const el = holder.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined; // no WebGL: the nav bar still has every link
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const post = new THREE.Group();
    scene.add(post);

    const fixed = [];
    const pole = solid(new THREE.CylinderGeometry(0.13, 0.13, 6.4, 20), "#f7f5f2", fixed);
    pole.position.y = -0.6;
    post.add(pole);
    for (let i = 0; i < 4; i++) {
      const band = solid(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 20), "#ff8c19", fixed);
      band.position.y = -2.05 - i * 0.42;
      post.add(band);
    }
    const lamp = solid(new THREE.SphereGeometry(0.34, 24, 16), "#ffd24a", fixed);
    lamp.position.y = 2.95;
    post.add(lamp);
    const hood = solid(new THREE.ConeGeometry(0.55, 0.34, 24), "#c9aff0", fixed);
    hood.position.y = 3.3;
    post.add(hood);
    const plate = solid(new THREE.BoxGeometry(1.3, 0.34, 0.2), "#f7f5f2", fixed);
    plate.position.set(0, 2.3, 0.16);
    post.add(plate);
    const plateText = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.3),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    );
    plateText.position.z = 0.11;
    plateText.renderOrder = 2;
    plate.add(plateText);

    const boards = BOARDS.map((board) => {
      const parts = [];
      const group = solid(arrow(board.side), board.color, parts);
      group.position.set(board.side * 0.45, board.y, 0.2);
      group.rotation.y = board.turn;
      const text = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 0.55),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
      );
      text.position.set(-board.side * 0.1, 0, 0.09);
      text.renderOrder = 2;
      group.add(text);
      post.add(group);
      return { ...board, group, parts, text };
    });

    // Draw the lettering once the heading font has arrived.
    let alive = true;
    document.fonts.load("800 150px 'Bricolage Grotesque Variable'").finally(() => {
      if (!alive) return;
      for (const b of boards) {
        b.text.material.map = textTexture(b.label);
        b.text.material.needsUpdate = true;
      }
      plateText.material.map = textTexture("MUMBAI");
      plateText.material.needsUpdate = true;
    });

    const pointer = { x: 0, y: 0 };
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2(9, 9);
    let hovered = null;

    const hit = (event) => {
      const box = el.getBoundingClientRect();
      ndc.set(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        -((event.clientY - box.top) / box.height) * 2 + 1,
      );
      ray.setFromCamera(ndc, camera);
      return boards.find((b) => ray.intersectObject(b.group, true).some((h) => h.object.isMesh)) ?? null;
    };
    const move = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const over = (event) => {
      hovered = hit(event);
      el.style.cursor = hovered ? "pointer" : "";
    };
    const out = () => (hovered = null);
    const click = (event) => {
      const board = hit(event);
      if (board) pick.current(board.target);
    };
    window.addEventListener("pointermove", move);
    el.addEventListener("pointermove", over);
    el.addEventListener("pointerleave", out);
    el.addEventListener("click", click);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      // Pull the camera back on narrow boxes so the boards stay in frame.
      camera.position.set(0, 0.25, Math.max(13, 8.6 / camera.aspect));
      camera.updateProjectionMatrix();
    };
    const sized = new ResizeObserver(resize);
    sized.observe(el);
    resize();

    const grey = new THREE.Color(GREY);
    let start;
    const frame = (time) => {
      start ??= time;
      const age = still ? 9 : (time - start) / 1000;
      // Outlines first, then the colour fills in.
      const fill = THREE.MathUtils.clamp((age - 0.9) / 0.8, 0, 1);
      const paint = (part, color) => {
        part.face.opacity = fill;
        part.side.opacity = fill;
        part.face.color.lerp(color, 0.12);
        part.line.color.set(fill > 0.5 ? INK : "#ffffff");
      };
      fixed.forEach((part) => paint(part, part.color));
      for (const b of boards) {
        const on = hovered === b;
        b.parts.forEach((part) => paint(part, hovered && !on ? grey : part.color));
        b.text.material.opacity = b.text.material.map ? fill : 0;
        b.group.scale.lerp(new THREE.Vector3(1, 1, 1).multiplyScalar(on ? 1.1 : 1), 0.15);
      }
      plateText.material.opacity = plateText.material.map ? fill : 0;

      if (!still) {
        post.rotation.y += (pointer.x * 0.45 - post.rotation.y) * 0.06;
        post.rotation.x += (pointer.y * 0.1 - post.rotation.x) * 0.06;
        post.position.y = Math.sin(time / 1400) * 0.04;
      }
      renderer.render(scene, camera);
    };
    // Only draw while the signpost is on screen.
    const seen = new IntersectionObserver(([entry]) =>
      renderer.setAnimationLoop(entry.isIntersecting ? frame : null),
    );
    seen.observe(el);

    return () => {
      alive = false;
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointermove", over);
      el.removeEventListener("pointerleave", out);
      el.removeEventListener("click", click);
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        o.geometry?.dispose();
        [o.material].flat().forEach((m) => {
          m?.map?.dispose();
          m?.dispose();
        });
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={holder} className="signpost" aria-hidden="true" />;
}
