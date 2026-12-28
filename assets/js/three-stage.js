import * as THREE from "../../vendor/three.module.min.js";
import { Juice } from "./juice.js";
import { PLAY_MODES, PlayGames } from "./play-games.js";

const PAL = {
  mist: 0xe6eef1,
  mist2: 0xdde6eb,
  horizon: 0xdce7ec,
  mint: 0x49a37f,
  mint2: 0x59b99d,
  mintMid: 0x3b8c6c,
  mintDeep: 0x236b55,
  sand: 0xb8a378,
  sand2: 0xd2bc8e,
  sandSoft: 0xf3efe4,
  slate: 0x6b8e9b,
  slateDeep: 0x2e4f5b,
  ink: 0x242b2d,
  white: 0xffffff,
  cream: 0xf7f1e7,
  paper: 0xf7fafb,
};

const VISUAL = new Set([
  "pinball", "pinata", "claw", "stack", "cookie", "plinko", "slot", "gasha",
  "race", "whack", "safe", "soup", "balloon", "catch", "scratch",
  ...PLAY_MODES,
]);

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.42,
    metalness: opts.metalness ?? 0.12,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    map: opts.map || null,
  });
}

function phys(color, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: opts.roughness ?? 0.28,
    metalness: opts.metalness ?? 0.18,
    clearcoat: opts.clearcoat ?? 0.55,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
    transmission: opts.transmission ?? 0,
  });
}

function addShadow(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function canvasTex(draw, w = 256, h = 256) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function checkerTex(a = "#b7c9d1", b = "#eef4f6") {
  return canvasTex((ctx, w, h) => {
    const n = 8;
    const s = w / n;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        ctx.fillStyle = (x + y) % 2 ? a : b;
        ctx.fillRect(x * s, y * s, s + 0.5, s + 0.5);
      }
    }
  });
}

function laneTex() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#c9d8de";
    ctx.fillRect(0, 0, w, h);
    const lanes = ["#d7e6ea", "#c5d6dc", "#dce8ed", "#cddce2"];
    lanes.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect((i * w) / 4, 0, w / 4 - 2, h);
    });
    ctx.fillStyle = "#f7fafb";
    for (let y = 0; y < h; y += 28) ctx.fillRect(w / 2 - 3, y, 6, 16);
    ctx.fillStyle = "#3b8c6c";
    ctx.fillRect(0, 0, 8, h);
    ctx.fillRect(w - 8, 0, 8, h);
  }, 256, 512);
}

function skyTex() {
  return canvasTex((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#dce7ec");
    g.addColorStop(0.48, "#e6eef1");
    g.addColorStop(1, "#f7fafb");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, 32, 256);
}

function bookMesh(color, w = 0.72, h = 0.16, d = 0.5) {
  const g = new THREE.Group();
  const cover = addShadow(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, { roughness: 0.34 })));
  const pages = addShadow(new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, h * 0.58, d * 0.9), mat(PAL.cream, { roughness: 0.72 })));
  pages.position.set(w * 0.035, 0, d * 0.03);
  const spine = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.07, h * 1.04, d * 1.02), mat(PAL.mintDeep)));
  spine.position.x = -w * 0.48;
  const band = addShadow(new THREE.Mesh(new THREE.BoxGeometry(w * 0.18, h * 1.05, d * 1.03), mat(PAL.sand2, { roughness: 0.4 })));
  band.position.x = w * 0.22;
  g.add(cover, pages, spine, band);
  return g;
}

function capsuleMesh(color) {
  const g = new THREE.Group();
  const top = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), phys(color)));
  top.position.y = 0.11;
  const bot = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), phys(PAL.white)));
  bot.position.y = -0.11;
  const band = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.14, 18), phys(color)));
  g.add(top, bot, band);
  return g;
}

function contactShadow(r = 0.7) {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(r, 24),
    new THREE.MeshBasicMaterial({ color: 0x1b3036, transparent: true, opacity: 0.22, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.02;
  return mesh;
}

class ThreeStage {
  constructor() {
    this.canvas = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.clock = new THREE.Clock();
    this.raf = 0;
    this.mode = "";
    this.root = null;
    this.actors = {};
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.running = false;
    this.play = null;
    this.motes = [];
    this.bits = [];
    this.camBase = { x: 0, y: 2.35, z: 5.6, lx: 0, ly: 1.2, lz: 0 };
    this.squash = [];
    this.boundResize = () => this.resize();
    this.boundPointer = (e) => this.onPointer(e);
    this.boundMove = (e) => this.onMove(e);
    this.boundUp = (e) => this.onUp(e);
    this.boundKey = (e) => this.onKey(e);
  }

  ensure() {
    if (this.renderer) return true;
    this.canvas = document.getElementById("threeCanvas");
    if (!this.canvas) return false;
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false });
    } catch {
      return false;
    }
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 90);
    window.addEventListener("resize", this.boundResize);
    window.addEventListener("keydown", this.boundKey);
    this.canvas.addEventListener("pointerdown", this.boundPointer);
    this.canvas.addEventListener("pointermove", this.boundMove);
    this.canvas.addEventListener("pointerup", this.boundUp);
    this.canvas.addEventListener("pointercancel", this.boundUp);
    this.play = new PlayGames(this, THREE);
    this.resize();
    return true;
  }

  resize() {
    if (!this.renderer || !this.camera) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  snapshot() {
    return (window.P52 && window.P52.snapshot && window.P52.snapshot()) || {};
  }

  mount(mode) {
    if (!this.ensure()) return false;
    if (this.mode === mode && this.running) {
      this.sync();
      return true;
    }
    this.clearWorld();
    this.mode = mode || "ambient";
    this.buildWorld(this.mode);
    this.running = true;
    this.canvas.classList.add("on");
    this.clock.start();
    if (!this.raf) this.loop();
    return true;
  }

  stop() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.clearWorld();
    this.mode = "";
    if (this.canvas) this.canvas.classList.remove("on");
    const slash = document.getElementById("slashCanvas");
    if (slash) slash.classList.remove("on");
    if (this.renderer) this.renderer.clear();
  }

  dispose() {
    this.stop();
    window.removeEventListener("resize", this.boundResize);
    window.removeEventListener("keydown", this.boundKey);
    if (this.canvas) {
      this.canvas.removeEventListener("pointerdown", this.boundPointer);
      this.canvas.removeEventListener("pointermove", this.boundMove);
      this.canvas.removeEventListener("pointerup", this.boundUp);
      this.canvas.removeEventListener("pointercancel", this.boundUp);
    }
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss?.();
    }
    this.renderer = null;
    this.scene = null;
    this.camera = null;
  }

  clearWorld() {
    if (!this.scene) return;
    const dump = (obj) => {
      obj.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            if (m.dispose) m.dispose();
          });
        }
      });
    };
    if (this.scene.background && this.scene.background.dispose) this.scene.background.dispose();
    this.scene.background = null;
    this.scene.fog = null;
    [...this.scene.children].forEach((child) => {
      dump(child);
      this.scene.remove(child);
    });
    this.root = null;
    this.actors = {};
    this.motes = [];
    this.bits = [];
    this.squash = [];
  }

  lights() {
    const hemi = new THREE.HemisphereLight(0xf7fbfc, 0x4f6d68, 0.72);
    const sun = new THREE.DirectionalLight(0xfff1d2, 2.15);
    sun.position.set(4.4, 9.2, 5.1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 40;
    sun.shadow.camera.left = -10;
    sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 10;
    sun.shadow.camera.bottom = -10;
    sun.shadow.bias = -0.0008;
    const rim = new THREE.DirectionalLight(0x8fd0bc, 0.95);
    rim.position.set(-5.4, 3.6, -4.2);
    const fill = new THREE.DirectionalLight(0xd7e6ee, 0.45);
    fill.position.set(0, 2.2, 6);
    this.scene.add(hemi, sun, rim, fill);
    this.actors.sun = sun;
  }

  sky() {
    this.scene.background = skyTex();
    this.scene.fog = new THREE.Fog(PAL.horizon, 14, 38);
  }

  pillar(x, z, h = 2.8) {
    const g = new THREE.Group();
    const shaft = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, h, 12), mat(PAL.slateDeep, { metalness: 0.32 })));
    shaft.position.y = h / 2;
    const cap = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), phys(PAL.sand, { metalness: 0.4 })));
    cap.position.y = h + 0.08;
    const lamp = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat(PAL.sand2, { emissive: PAL.sand, emissiveIntensity: 0.45 })));
    lamp.position.y = h - 0.15;
    g.add(shaft, cap, lamp);
    g.position.set(x, 0, z);
    this.scene.add(g);
  }

  shelf(x, z, rot = 0) {
    const g = new THREE.Group();
    const frame = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.6, 0.38), mat(PAL.slateDeep, { roughness: 0.5 })));
    frame.position.y = 1.3;
    g.add(frame);
    const colors = [PAL.mint, PAL.sand, PAL.slate, PAL.mintMid, PAL.mintDeep];
    for (let row = 0; row < 3; row++) {
      const plank = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.4), mat(PAL.sand)));
      plank.position.set(0, 0.38 + row * 0.7, 0.02);
      g.add(plank);
      for (let col = 0; col < 4; col++) {
        const bk = bookMesh(colors[(row + col) % 5], 0.32, 0.52, 0.22);
        bk.rotation.z = Math.PI / 2;
        bk.position.set(-0.7 + col * 0.46, 0.68 + row * 0.7, 0.04);
        g.add(bk);
      }
    }
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    this.scene.add(g);
  }

  studioFloor() {
    const tex = checkerTex();
    tex.repeat.set(12, 12);
    const floor = addShadow(new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mat(PAL.white, { map: tex, roughness: 0.78 })));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);
    const ring = addShadow(new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.09, 12, 48), mat(PAL.mintMid, { metalness: 0.38 })));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.03;
    this.scene.add(ring);
    [[-3.3, -2.6], [3.3, -2.6], [-3.3, 2.8], [3.3, 2.8]].forEach(([x, z]) => this.pillar(x, z));
    this.shelf(-2.5, -4.4, 0.18);
    this.shelf(2.5, -4.4, -0.18);
    const back = addShadow(new THREE.Mesh(new THREE.BoxGeometry(12, 4.2, 0.3), mat(0xc5d5dc, { roughness: 0.7 })));
    back.position.set(0, 2.1, -5.4);
    this.scene.add(back);
  }

  trackWorld() {
    const tex = laneTex();
    tex.repeat.set(1, 14);
    const floor = addShadow(new THREE.Mesh(new THREE.PlaneGeometry(7.2, 46), mat(PAL.white, { map: tex, roughness: 0.8 })));
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -14;
    floor.receiveShadow = true;
    this.scene.add(floor);
    this.actors.lines = [];
    for (let i = 0; i < 20; i++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 1.15), mat(PAL.paper));
      line.position.set(0, 0.03, -i * 2.1);
      this.scene.add(line);
      this.actors.lines.push(line);
    }
    const leftWall = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.55, 46), mat(PAL.mintDeep)));
    leftWall.position.set(-3.7, 0.78, -14);
    const rightWall = leftWall.clone();
    rightWall.position.x = 3.7;
    this.scene.add(leftWall, rightWall);
    const rumbleL = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 46), mat(PAL.sand)));
    rumbleL.position.set(-3.35, 0.05, -14);
    const rumbleR = rumbleL.clone();
    rumbleR.position.x = 3.35;
    this.scene.add(rumbleL, rumbleR);
    for (let i = 0; i < 10; i++) {
      this.pillar(i % 2 ? 3.45 : -3.45, -1.2 - i * 3.6, 2.4);
      if (i % 2 === 0) this.shelf(i % 4 === 0 ? -4.7 : 4.7, -2 - i * 3.6, i % 4 === 0 ? 0.4 : -0.4);
    }
  }

  buildWorld(mode) {
    this.sky();
    this.lights();
    this.root = new THREE.Group();
    this.scene.add(this.root);

    if (PLAY_MODES.has(mode)) {
      this.play.build(mode);
    } else if (mode === "race" || mode === "catch") {
      this.trackWorld();
      this.camera.fov = 60;
      this.camera.position.set(0, 2.45, 6.35);
      this.camera.lookAt(0, 0.48, -4.4);
    } else {
      this.studioFloor();
      this.camera.fov = 58;
      this.camera.position.set(0, 2.35, 5.6);
      this.camera.lookAt(0, 1.2, 0);
    }
    this.camera.updateProjectionMatrix();
    this.rememberCam();
    this.spawnMotes();

    const builders = {
      pinball: () => this.buildPinball(),
      pinata: () => this.buildPinata(),
      claw: () => this.buildClaw(),
      stack: () => this.buildStack(),
      cookie: () => this.buildCookie(),
      plinko: () => this.buildPlinko(),
      slot: () => this.buildSlot(),
      gasha: () => this.buildGasha(),
      race: () => this.buildRace(),
      whack: () => this.buildWhack(),
      safe: () => this.buildSafe(),
      soup: () => this.buildSoup(),
      balloon: () => this.buildBalloon(),
      catch: () => this.buildCatch(),
      scratch: () => this.buildScratch(),
      ambient: () => this.buildAmbient(),
    };
    if (!PLAY_MODES.has(mode)) (builders[mode] || builders.ambient)();
    this.rememberCam();
    this.sync();
  }

  buildAmbient() {
    this.actors.books = [];
    for (let i = 0; i < 12; i++) {
      const b = bookMesh([PAL.mint, PAL.sand, PAL.slate][i % 3], 0.85, 0.2, 0.58);
      b.position.set((i % 4) * 1.15 - 1.7, 1.15 + (i % 3) * 0.35, -1.2 - Math.floor(i / 4) * 1.3);
      b.rotation.y = i * 0.35;
      this.root.add(b);
      this.actors.books.push(b);
    }
  }

  buildPinball() {
    this.camera.fov = 58;
    this.camera.position.set(0, 3.85, 6.15);
    this.camera.lookAt(0, 1.2, 0.05);
    this.camera.updateProjectionMatrix();
    const cabinet = addShadow(new THREE.Mesh(new THREE.BoxGeometry(4.3, 3.6, 0.28), mat(PAL.slateDeep, { metalness: 0.28 })));
    cabinet.position.set(0, 2.35, -2.55);
    this.root.add(cabinet);
    const glass = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.7, 2.7, 0.08), phys(PAL.mint2, { transparent: true, opacity: 0.35, roughness: 0.08 })));
    glass.position.set(0, 2.45, -2.38);
    this.root.add(glass);
    [-1.05, 0, 1.05].forEach((x, i) => {
      const deco = bookMesh([PAL.mint, PAL.sand, PAL.slate][i], 0.72, 0.18, 0.5);
      deco.position.set(x, 2.35, -2.22);
      deco.rotation.x = -0.2;
      this.root.add(deco);
    });
    for (let i = 0; i < 5; i++) {
      const bulb = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), mat([PAL.mint, PAL.sand, PAL.slate][i % 3], { emissive: [PAL.mint, PAL.sand, PAL.slate][i % 3], emissiveIntensity: 0.55 })));
      bulb.position.set((i - 2) * 0.62, 3.85, -2.3);
      this.root.add(bulb);
    }
    const table = addShadow(new THREE.Mesh(new THREE.BoxGeometry(4.05, 0.22, 5.9), mat(PAL.mintMid, { roughness: 0.4 })));
    table.position.set(0, 0.55, 0.15);
    table.rotation.x = -0.42;
    this.root.add(table);
    const felt = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.04, 5.5), mat(0x5aa888, { roughness: 0.55 })));
    felt.position.set(0, 0.68, 0.12);
    felt.rotation.x = -0.42;
    this.root.add(felt);
    const railMat = mat(PAL.sand, { metalness: 0.42, roughness: 0.28 });
    [[-2.02, 0], [2.02, 0]].forEach(([x]) => {
      const rail = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 5.9), railMat));
      rail.position.set(x, 0.78, 0.15);
      rail.rotation.x = -0.42;
      this.root.add(rail);
    });
    this.actors.bumpers = [];
    const spots = [
      [-0.95, 0.55, PAL.mint],
      [0, 1.15, PAL.sand],
      [0.95, 0.55, PAL.slate],
      [-0.55, -0.35, PAL.slateDeep],
      [0.55, -0.35, PAL.mintDeep],
    ];
    spots.forEach(([x, z, c]) => {
      const bump = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.4, 24), phys(c, { metalness: 0.38 })));
      bump.position.set(x, 1.05, z);
      bump.rotation.x = -0.42;
      this.root.add(bump);
      this.actors.bumpers.push(bump);
    });
    const slot = addShadow(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.42), mat(PAL.sand, { emissive: PAL.sand, emissiveIntensity: 0.35 })));
    slot.position.set(0, 0.62, 2.35);
    this.root.add(slot);
    const flipL = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.22), mat(PAL.slateDeep, { metalness: 0.4 })));
    flipL.position.set(-0.7, 0.7, 1.85);
    flipL.rotation.y = 0.35;
    const flipR = flipL.clone();
    flipR.position.x = 0.7;
    flipR.rotation.y = -0.35;
    this.root.add(flipL, flipR);
    this.actors.ball = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 18), phys(0xd5dee3, { metalness: 0.88, roughness: 0.16 })));
    this.actors.ball.position.set(0, 0.95, 2.15);
    this.root.add(this.actors.ball);
    this.actors.ballVel = new THREE.Vector3();
    const shadow = contactShadow(0.28);
    shadow.position.set(0, 0.72, 2.15);
    this.root.add(shadow);
    this.actors.ballShadow = shadow;
  }

  buildPinata() {
    this.camera.fov = 56;
    this.camera.position.set(0.1, 2.28, 5.2);
    this.camera.lookAt(0, 1.82, 0);
    this.camera.updateProjectionMatrix();
    const beam = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 0.16), mat(PAL.sand, { metalness: 0.25 })));
    beam.position.set(0, 4.15, 0);
    this.root.add(beam);
    const rope = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.7, 10), mat(PAL.sand2)));
    rope.position.set(0, 3.25, 0);
    this.root.add(rope);
    const body = new THREE.Group();
    const colors = [PAL.mint, PAL.sand, PAL.slate, PAL.mintMid];
    for (let i = 0; i < 12; i++) {
      const piece = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.4, 0.58), phys(colors[i % 4])));
      piece.position.set(((i % 3) - 1) * 0.56, 2.05 + Math.floor(i / 3) * 0.38, ((i % 2) - 0.5) * 0.08);
      body.add(piece);
    }
    for (let i = 0; i < 9; i++) {
      const tassel = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.62, 0.11), mat(colors[i % 4])));
      tassel.position.set((i - 4) * 0.16, 1.48, 0.12);
      body.add(tassel);
    }
    const eyeL = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), mat(PAL.ink)));
    eyeL.position.set(-0.28, 2.55, 0.32);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.28;
    body.add(eyeL, eyeR);
    body.userData.hit = true;
    this.root.add(body);
    this.actors.pinata = body;
    this.actors.burst = [];
    const shade = contactShadow(1.15);
    this.root.add(shade);
  }

  buildClaw() {
    this.camera.fov = 54;
    this.camera.position.set(0, 2.35, 5.75);
    this.camera.lookAt(0, 1.52, 0);
    this.camera.updateProjectionMatrix();
    const base = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.38, 2.7), mat(PAL.mintDeep)));
    base.position.y = 0.19;
    this.root.add(base);
    const pit = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.08, 2.35), mat(PAL.mintMid, { roughness: 0.5 })));
    pit.position.y = 0.4;
    this.root.add(pit);
    [[-1.75, -1.2], [1.75, -1.2], [-1.75, 1.2], [1.75, 1.2]].forEach(([x, z]) => {
      const pillar = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.15, 0.16), mat(PAL.slateDeep, { metalness: 0.42 })));
      pillar.position.set(x, 1.85, z);
      this.root.add(pillar);
    });
    const roof = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.22, 2.75), mat(PAL.sand, { metalness: 0.3 })));
    roof.position.y = 3.45;
    this.root.add(roof);
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 2.85, 2.45),
      phys(0xdff3f6, { transparent: true, opacity: 0.16, transmission: 0.55, roughness: 0.05 })
    );
    glass.position.y = 1.9;
    this.root.add(glass);
    const rail = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.1, 0.12), mat(PAL.sand2, { metalness: 0.5 })));
    rail.position.set(0, 3.15, 0);
    this.root.add(rail);
    const claw = new THREE.Group();
    const cable = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.05, 8), mat(PAL.ink)));
    cable.position.y = -0.52;
    claw.add(cable);
    for (let i = 0; i < 3; i++) {
      const prong = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), mat(PAL.slateDeep, { metalness: 0.55 })));
      prong.position.set(Math.cos((i * Math.PI * 2) / 3) * 0.16, -1.15, Math.sin((i * Math.PI * 2) / 3) * 0.16);
      prong.rotation.z = Math.cos((i * Math.PI * 2) / 3) * 0.4;
      claw.add(prong);
    }
    claw.position.set(0, 3.1, 0);
    this.root.add(claw);
    this.actors.claw = claw;
    this.actors.caps = [];
    const cols = [PAL.mint, PAL.slateDeep, PAL.sand];
    for (let i = 0; i < 12; i++) {
      const cap = capsuleMesh(cols[i % 3]);
      cap.position.set((i % 4) * 0.72 - 1.08, 0.62, Math.floor(i / 4) * 0.62 - 0.62);
      cap.rotation.z = (i % 3) * 0.28;
      this.root.add(cap);
      this.actors.caps.push(cap);
    }
    const chute = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.45), mat(PAL.sand)));
    chute.position.set(0, 0.28, 1.35);
    this.root.add(chute);
  }

  buildStack() {
    this.camera.fov = 54;
    this.camera.position.set(0.48, 2.15, 5.85);
    this.camera.lookAt(0, 0.95, 0);
    this.camera.updateProjectionMatrix();
    const ped = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.82, 0.34, 32), mat(PAL.slateDeep, { metalness: 0.28 })));
    ped.position.y = 0.17;
    this.root.add(ped);
    const rim = addShadow(new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.065, 10, 32), mat(PAL.sand, { metalness: 0.4 })));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.35;
    this.root.add(rim);
    const shade = contactShadow(1.8);
    this.root.add(shade);
    this.actors.stackBooks = [];
    this.actors.mover = bookMesh(PAL.slate, 2.05, 0.42, 1.28);
    this.actors.mover.position.set(0, 1.18, 0);
    this.root.add(this.actors.mover);
  }

  buildCookie() {
    this.camera.fov = 50;
    this.camera.position.set(0, 2.05, 4.55);
    this.camera.lookAt(0, 1.35, 0);
    this.camera.updateProjectionMatrix();
    const ped = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.55, 0.32, 28), mat(PAL.slateDeep)));
    ped.position.y = 0.16;
    this.root.add(ped);
    const left = addShadow(new THREE.Mesh(new THREE.SphereGeometry(1.12, 28, 20, 0, Math.PI), phys(PAL.sand)));
    left.rotation.y = Math.PI / 2;
    left.position.set(-0.16, 1.5, 0);
    const right = left.clone();
    right.position.x = 0.16;
    right.rotation.y = -Math.PI / 2;
    this.root.add(left, right);
    this.actors.cookieL = left;
    this.actors.cookieR = right;
    const slip = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 0.48), mat(PAL.white)));
    slip.position.set(0, 1.48, 0);
    slip.visible = false;
    this.root.add(slip);
    this.actors.slip = slip;
    this.root.add(contactShadow(1.2));
  }

  buildPlinko() {
    this.camera.fov = 56;
    this.camera.position.set(0, 3.05, 6.45);
    this.camera.lookAt(0, 2.05, 0);
    this.camera.updateProjectionMatrix();
    const board = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.7, 5.4, 0.18), mat(0xd5e3e8)));
    board.position.set(0, 2.55, -0.35);
    board.rotation.x = -0.22;
    this.root.add(board);
    const frame = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.95, 5.65, 0.12), mat(PAL.slateDeep)));
    frame.position.set(0, 2.55, -0.48);
    frame.rotation.x = -0.22;
    this.root.add(frame);
    this.actors.pegs = [];
    for (let row = 0; row < 8; row++) {
      const cols = row + 3;
      for (let col = 0; col < cols; col++) {
        const peg = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.26, 12), mat(PAL.mintDeep, { metalness: 0.5 })));
        peg.rotation.x = Math.PI / 2;
        peg.position.set((col - (cols - 1) / 2) * 0.42, 4.55 - row * 0.46, 0.02);
        this.root.add(peg);
        this.actors.pegs.push(peg);
      }
    }
    this.actors.pockets = [];
    for (let i = 0; i < 5; i++) {
      const pocket = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.42), mat([PAL.mint, PAL.slate, PAL.sand][i % 3])));
      pocket.position.set((i - 2) * 0.68, 0.42, 0.35);
      this.root.add(pocket);
      this.actors.pockets.push(pocket);
    }
    this.actors.coin = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 20), phys(PAL.sand, { metalness: 0.7 })));
    this.actors.coin.rotation.x = Math.PI / 2;
    this.actors.coin.position.set(0, 5.15, 0.18);
    this.root.add(this.actors.coin);
  }

  buildSlot() {
    this.camera.fov = 52;
    this.camera.position.set(0.12, 2.15, 6.15);
    this.camera.lookAt(0, 1.55, 0);
    this.camera.updateProjectionMatrix();
    const cab = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.15, 1.55), mat(PAL.mintDeep)));
    cab.position.y = 1.65;
    this.root.add(cab);
    const trim = addShadow(new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.18, 1.7), mat(PAL.sand, { metalness: 0.35 })));
    trim.position.y = 3.25;
    this.root.add(trim);
    this.actors.drums = [];
    for (let i = 0; i < 3; i++) {
      const drum = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.78, 24), phys([PAL.sandSoft, PAL.white, PAL.mist2][i])));
      drum.rotation.z = Math.PI / 2;
      drum.position.set((i - 1) * 0.95, 1.85, 0.62);
      this.root.add(drum);
      this.actors.drums.push(drum);
    }
    const lever = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.25, 10), mat(PAL.sand, { metalness: 0.5 })));
    lever.position.set(1.95, 2.05, 0.15);
    this.root.add(lever);
    const knob = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), phys(PAL.slate)));
    knob.position.set(1.95, 2.72, 0.15);
    this.root.add(knob);
    this.actors.lever = lever;
    this.root.add(contactShadow(1.6));
  }

  buildGasha() {
    this.camera.fov = 50;
    this.camera.position.set(0, 2.1, 4.55);
    this.camera.lookAt(0, 1.5, 0);
    this.camera.updateProjectionMatrix();
    const stand = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.48, 24), mat(PAL.mintDeep)));
    stand.position.y = 0.24;
    this.root.add(stand);
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1.42, 28, 22),
      phys(0xe8f6f8, { transparent: true, opacity: 0.28, transmission: 0.6, roughness: 0.04 })
    );
    globe.position.y = 1.95;
    this.root.add(globe);
    this.actors.gcaps = [];
    for (let i = 0; i < 16; i++) {
      const cap = capsuleMesh([PAL.mint, PAL.slateDeep, PAL.sand][i % 3]);
      cap.scale.setScalar(0.82);
      cap.position.set(Math.sin(i) * 0.62, 1.55 + (i % 4) * 0.2, Math.cos(i * 1.3) * 0.62);
      this.root.add(cap);
      this.actors.gcaps.push(cap);
    }
    const dial = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.16, 20), phys(PAL.sand, { metalness: 0.45 })));
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 0.68, 1.22);
    this.root.add(dial);
    this.actors.dial = dial;
    this.root.add(contactShadow(1.3));
  }

  buildRace() {
    this.actors.racers = [];
    const colors = [PAL.mint, PAL.slate, PAL.sand, PAL.mintDeep];
    for (let i = 0; i < 4; i++) {
      const racer = bookMesh(colors[i], 0.86, 0.28, 1.12);
      racer.position.set(-1.28 + i * 0.85, 0.4, 1.35);
      racer.scale.setScalar(1.05);
      this.root.add(racer);
      this.actors.racers.push(racer);
      const shade = contactShadow(0.42);
      shade.position.set(-1.28 + i * 0.85, 0.03, 1.35);
      this.root.add(shade);
    }
    const archL = addShadow(new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.5, 0.22), mat(PAL.sand)));
    archL.position.set(-3.15, 1.25, -16);
    const archR = archL.clone();
    archR.position.x = 3.15;
    const top = addShadow(new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.24, 0.24), mat(PAL.sand2)));
    top.position.set(0, 2.5, -16);
    const banner = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 0.08), mat(PAL.mint)));
    banner.position.set(0, 2.05, -15.9);
    this.root.add(archL, archR, top, banner);
  }

  buildWhack() {
    this.camera.fov = 52;
    this.camera.position.set(0, 4.55, 4.85);
    this.camera.lookAt(0, 0.25, 0);
    this.camera.updateProjectionMatrix();
    const board = addShadow(new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.32, 4.3), mat(PAL.sand2, { roughness: 0.58 })));
    board.position.y = 0.18;
    this.root.add(board);
    this.actors.holes = [];
    this.actors.whackBooks = [];
    for (let i = 0; i < 9; i++) {
      const x = (i % 3) * 1.2 - 1.2;
      const z = Math.floor(i / 3) * 1.2 - 1.2;
      const hole = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.44, 0.18, 20), mat(PAL.slateDeep)));
      hole.position.set(x, 0.36, z);
      this.root.add(hole);
      const bk = bookMesh(PAL.mint, 0.62, 0.18, 0.46);
      bk.position.set(x, 0.2, z);
      bk.visible = false;
      bk.userData.whack = i;
      this.root.add(bk);
      this.actors.holes.push(hole);
      this.actors.whackBooks.push(bk);
    }
  }

  buildSafe() {
    this.camera.fov = 50;
    this.camera.position.set(0, 2.05, 5.15);
    this.camera.lookAt(0, 1.45, 0);
    this.camera.updateProjectionMatrix();
    const body = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.55, 1.45), mat(PAL.slateDeep, { metalness: 0.48, roughness: 0.28 })));
    body.position.y = 1.5;
    this.root.add(body);
    const door = new THREE.Group();
    const plate = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.16), mat(PAL.sand, { metalness: 0.52, roughness: 0.26 })));
    door.add(plate);
    const dial = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.16, 24), phys(PAL.mintDeep, { metalness: 0.42 })));
    dial.rotation.x = Math.PI / 2;
    dial.position.z = 0.16;
    door.add(dial);
    door.position.set(0, 1.5, 0.8);
    this.root.add(door);
    this.actors.door = door;
    this.actors.dial = dial;
    this.root.add(contactShadow(1.4));
  }

  buildSoup() {
    this.camera.fov = 50;
    this.camera.position.set(0, 2.2, 4.55);
    this.camera.lookAt(0, 1.2, 0);
    this.camera.updateProjectionMatrix();
    const pot = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.08, 1.25, 28), phys(PAL.mintDeep, { metalness: 0.38 })));
    pot.position.y = 0.82;
    this.root.add(pot);
    const rim = addShadow(new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.08, 10, 28), mat(PAL.sand, { metalness: 0.42 })));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 1.45;
    this.root.add(rim);
    this.actors.orbs = [];
    for (let i = 0; i < 8; i++) {
      const orb = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), phys([PAL.mint2, PAL.sand, PAL.slate][i % 3], { emissive: PAL.mint2, emissiveIntensity: 0.28 })));
      orb.position.set(Math.sin(i) * 0.48, 1.55, Math.cos(i) * 0.48);
      this.root.add(orb);
      this.actors.orbs.push(orb);
    }
    this.actors.bottles = [];
    for (let i = 0; i < 3; i++) {
      const bottle = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.7, 14), phys([PAL.mint, PAL.slate, PAL.sand][i])));
      this.root.add(bottle);
      this.actors.bottles.push(bottle);
    }
    this.root.add(contactShadow(1.3));
  }

  buildBalloon() {
    this.camera.fov = 54;
    this.camera.position.set(0, 2.2, 6.15);
    this.camera.lookAt(0, 2.0, 0);
    this.camera.updateProjectionMatrix();
    this.actors.balloons = [];
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const ball = addShadow(new THREE.Mesh(new THREE.SphereGeometry(0.58, 22, 16), phys([PAL.mint, PAL.slate, PAL.sand][i % 3])));
      const knot = addShadow(new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.16, 10), mat(PAL.mintDeep)));
      knot.position.y = -0.6;
      const string = addShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 6), mat(PAL.sand)));
      string.position.y = -1.0;
      g.add(ball, knot, string);
      g.position.set((i % 3) * 1.15 - 1.15, 1.55 + Math.floor(i / 3) * 1.45, 0);
      g.userData.balloon = i;
      this.root.add(g);
      this.actors.balloons.push(g);
    }
  }

  buildCatch() {
    this.actors.basket = bookMesh(PAL.mintDeep, 1.55, 0.3, 0.95);
    this.actors.basket.position.set(0, 0.44, 1.55);
    this.actors.basket.scale.setScalar(1.38);
    this.root.add(this.actors.basket);
    this.actors.falling = [];
    this.actors.idleBooks = [];
    for (let i = 0; i < 4; i++) {
      const bk = bookMesh([PAL.mint, PAL.sand, PAL.slate, PAL.mintMid][i], 0.78, 0.22, 0.56);
      bk.position.set(-1.8 + i * 1.2, 0.48, -1.6 - i * 1.5);
      this.root.add(bk);
      this.actors.idleBooks.push(bk);
    }
  }

  buildScratch() {
    this.camera.fov = 52;
    this.camera.position.set(0, 2.05, 6.15);
    this.camera.lookAt(0, 1.35, 0);
    this.camera.updateProjectionMatrix();
    const stand = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.18, 0.7), mat(PAL.slateDeep)));
    stand.position.set(0, 0.2, 0.2);
    this.root.add(stand);
    const card = addShadow(new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.7, 0.12), phys(PAL.sand, { metalness: 0.55, roughness: 0.25 })));
    card.position.y = 1.55;
    this.root.add(card);
    this.actors.scratch = card;
    this.root.add(contactShadow(1.4));
  }

  sync() {
    const s = this.snapshot();
    if (this.mode === "claw" && this.actors.claw && s.claw) {
      this.actors.claw.position.x = (s.claw.pos - 1.5) * 0.78;
      this.actors.claw.position.y = s.claw.phase === "drop" || s.claw.phase === "lift" ? 2.25 : 3.1;
      (s.claw.caps || []).forEach((c, i) => {
        if (this.actors.caps[i]) this.actors.caps[i].visible = !c.gone;
      });
    }
    if (this.mode === "pinata" && this.actors.pinata && s.pinata) {
      this.actors.pinata.visible = !s.pinata.open;
      this.actors.pinata.rotation.z = s.pinata.shake ? 0.18 : Math.sin(performance.now() / 700) * 0.08;
      this.actors.pinata.scale.setScalar(1 + (s.pinata.taps || 0) * 0.02);
    }
    if (this.mode === "cookie" && this.actors.cookieL && s.cookie) {
      const open = !!s.cookie.open;
      this.actors.cookieL.position.x = open ? -1.15 : -0.16;
      this.actors.cookieR.position.x = open ? 1.15 : 0.16;
      this.actors.slip.visible = open;
    }
    if (this.mode === "safe" && this.actors.door && s.safe) {
      this.actors.door.rotation.y = s.safe.open ? -1.1 : 0;
      this.actors.dial.rotation.z = (s.safe.tries || 0) * 0.6;
    }
    if (this.mode === "slot" && this.actors.drums && s.slot) {
      this.actors.spinSlot = !!s.slot.spinning;
    }
    if (this.mode === "gasha" && this.actors.dial && s.gasha) {
      this.actors.spinGasha = !!s.gasha.spinning;
    }
    if (this.mode === "stack") this.syncStack(s.stack);
    if (this.mode === "whack") this.syncWhack(s.whack);
    if (this.mode === "race") this.syncRace(s.race);
    if (this.mode === "catch") this.syncCatch(s.catch);
    if (this.mode === "balloon") this.syncBalloon(s.balloon);
    if (this.mode === "pinball" && s.pinball) this.actors.pinballBusy = !!s.pinball.busy;
    if (this.mode === "plinko" && s.plinko) this.actors.plinkoBusy = !!s.plinko.busy;
  }

  syncStack(stack) {
    if (!this.actors.mover) return;
    this.actors.stackBooks.forEach((b) => this.root.remove(b));
    this.actors.stackBooks = [];
    const floors = stack && stack.floors && stack.floors.length ? stack.floors : [{ left: 10, width: 80, color: "teal" }];
    floors.forEach((f, i) => {
      const color = f.color === "gold" ? PAL.sand : f.color === "coral" ? PAL.slate : PAL.mintMid;
      const bk = bookMesh(color, Math.max(1.45, f.width / 30), 0.4, 1.24);
      bk.position.set((f.left + f.width / 2 - 50) / 20, 0.6 + i * 0.48, 0);
      this.root.add(bk);
      this.actors.stackBooks.push(bk);
    });
    const h = floors.length;
    this.camera.fov = 54;
    this.camera.position.set(0.48, 2.1 + h * 0.16, 5.85);
    this.camera.lookAt(0, 0.92 + h * 0.12, 0);
    this.camera.updateProjectionMatrix();
    this.actors.mover.visible = !(stack && stack.done);
    const cur = (stack && stack.cur) || { left: 8, width: 80 };
    this.actors.mover.position.set((cur.left + cur.width / 2 - 50) / 20, 0.68 + h * 0.48, 0);
  }

  syncWhack(whack) {
    if (!whack || !this.actors.whackBooks) return;
    (whack.holes || []).forEach((h, i) => {
      const bk = this.actors.whackBooks[i];
      if (!bk) return;
      bk.visible = !!h;
      if (h) {
        const color = h.color === "gold" ? PAL.sand : h.color === "coral" ? PAL.slate : PAL.mint;
        bk.position.y = 0.55;
        bk.children[0].material.color.setHex(color);
      }
    });
  }

  syncRace(race) {
    if (!race || !this.actors.racers) return;
    this.actors.racers.forEach((r, i) => {
      const p = (race.pos && race.pos[i]) || 0;
      r.position.z = 1.35 - (p / 100) * 16.6;
    });
  }

  syncCatch(catchState) {
    if (!catchState || !this.actors.basket) return;
    this.actors.basket.position.x = ((catchState.basket || 50) - 50) / 14;
    const items = catchState.items || [];
    const live = items.length > 0 || catchState.running;
    if (this.actors.idleBooks) this.actors.idleBooks.forEach((b) => { b.visible = !live; });
    while (this.actors.falling.length < items.length) {
      const bk = bookMesh(PAL.sand, 0.58, 0.18, 0.42);
      this.root.add(bk);
      this.actors.falling.push(bk);
    }
    this.actors.falling.forEach((bk, i) => {
      const it = items[i];
      bk.visible = !!it;
      if (!it) return;
      bk.position.set((it.x - 50) / 14, 0.52, 1.55 - (it.y / 100) * 11);
    });
  }

  syncBalloon(balloon) {
    if (!balloon || !this.actors.balloons) return;
    (balloon.items || []).forEach((b, i) => {
      if (this.actors.balloons[i]) this.actors.balloons[i].visible = !b.popped;
    });
  }

  aimPointer(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
  }

  rememberCam() {
    if (!this.camera) return;
    this.camBase = {
      x: this.camera.position.x,
      y: this.camera.position.y,
      z: this.camera.position.z,
      lx: 0,
      ly: 1.1,
      lz: 0,
    };
  }

  spawnMotes() {
    this.motes = [];
    for (let i = 0; i < 36; i++) {
      const mote = new THREE.Mesh(
        new THREE.SphereGeometry(0.035 + (i % 3) * 0.012, 8, 6),
        mat([PAL.mint2, PAL.sand2, PAL.white][i % 3], { emissive: PAL.mint2, emissiveIntensity: 0.55, transparent: true, opacity: 0.8 })
      );
      mote.position.set((Math.random() - 0.5) * 8, 0.4 + Math.random() * 3.4, (Math.random() - 0.5) * 8);
      mote.userData.seed = Math.random() * 10;
      this.scene.add(mote);
      this.motes.push(mote);
    }
  }

  juiceBurst(pos, color = PAL.mint2, n = 12) {
    if (!this.scene || !pos) return;
    for (let i = 0; i < n; i++) {
      const bit = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.07, 0.07),
        mat(color, { emissive: color, emissiveIntensity: 0.4 })
      );
      bit.position.copy(pos);
      bit.userData.vel = new THREE.Vector3((Math.random() - 0.5) * 3.2, 1.6 + Math.random() * 2.4, (Math.random() - 0.5) * 3.2);
      bit.userData.life = 0.7;
      this.scene.add(bit);
      this.bits.push(bit);
    }
  }

  juiceShake(n) {
    Juice.addShake(n);
  }

  juiceSquash(obj) {
    if (!obj) return;
    obj.scale.set(1.16, 0.82, 1.16);
    this.squash.push(obj);
  }

  onMove(e) {
    if (!this.running || !this.camera) return;
    if (PLAY_MODES.has(this.mode) && this.play) this.play.pointer("move", e);
    if (this.mode === "catch" && window.P52 && window.P52.catchMove) {
      window.P52.catchMove((e.clientX / window.innerWidth) * 100);
    }
    if (this.mode === "claw" && window.P52 && window.P52.clawAim) {
      const x = e.clientX / window.innerWidth;
      window.P52.clawAim(Math.max(0, Math.min(3, Math.round(x * 3))));
    }
    if (this.mode === "scratch" && window.P52 && window.P52.scratchDrag) window.P52.scratchDrag();
  }

  onUp(e) {
    if (!this.running) return;
    if (PLAY_MODES.has(this.mode) && this.play) this.play.pointer("up", e);
  }

  onKey(e) {
    if (!this.running) return;
    if (PLAY_MODES.has(this.mode) && this.play) this.play.key(e);
    if (this.mode === "stack" && (e.key === " " || e.key === "Enter") && window.P52 && window.P52.stackDrop) window.P52.stackDrop();
    if (this.mode === "pinball" && (e.key === " " || e.key === "Enter") && window.P52 && window.P52.pinballShoot) window.P52.pinballShoot();
  }

  onPointer(e) {
    if (!this.running || !this.camera) return;
    this.aimPointer(e);
    const s = this.snapshot();
    if (this.mode === "pinata" && this.actors.pinata) {
      const hits = this.raycaster.intersectObject(this.actors.pinata, true);
      if (hits.length && window.P52 && window.P52.pinataHit) window.P52.pinataHit();
    }
    if (this.mode === "cookie" && window.P52 && window.P52.cookieHit) {
      const hits = this.raycaster.intersectObjects([this.actors.cookieL, this.actors.cookieR], true);
      if (hits.length) window.P52.cookieHit();
    }
    if (this.mode === "whack" && this.actors.whackBooks) {
      const hits = this.raycaster.intersectObjects(this.actors.whackBooks, true);
      if (hits.length) {
        let obj = hits[0].object;
        while (obj && obj.userData.whack == null) obj = obj.parent;
        if (obj && window.P52 && window.P52.whackHit) window.P52.whackHit(obj.userData.whack);
      }
    }
    if (this.mode === "balloon" && this.actors.balloons) {
      const hits = this.raycaster.intersectObjects(this.actors.balloons, true);
      if (hits.length) {
        let obj = hits[0].object;
        while (obj && obj.userData.balloon == null) obj = obj.parent;
        if (obj && window.P52 && window.P52.balloonHit) window.P52.balloonHit(obj.userData.balloon);
      }
    }
    this.onMove(e);
    if (PLAY_MODES.has(this.mode) && this.play) this.play.pointer("down", e);
    if (this.mode === "claw" && s.claw && window.P52 && window.P52.clawAim) {
      const x = e.clientX / window.innerWidth;
      window.P52.clawAim(Math.max(0, Math.min(3, Math.round(x * 3))));
    }
    if (this.mode === "pinball" && window.P52 && window.P52.pinballShoot) window.P52.pinballShoot();
    if (this.mode === "stack" && window.P52 && window.P52.stackDrop) window.P52.stackDrop();
    if (this.mode === "plinko" && window.P52 && window.P52.plinkoDrop) window.P52.plinkoDrop();
    if (this.mode === "slot" && window.P52 && window.P52.slotSpin) window.P52.slotSpin();
    if (this.mode === "gasha" && window.P52 && window.P52.gashaSpin) window.P52.gashaSpin();
    if (this.mode === "scratch" && window.P52 && window.P52.scratchDrag) window.P52.scratchDrag();
    if (this.mode === "pinata") this.juiceShake(0.16);
    Juice.audio();
  }

  loop() {
    this.raf = requestAnimationFrame(() => this.loop());
    if (!this.running || !this.renderer || !this.scene) return;
    const t = this.clock.getElapsedTime();
    const dt = Math.min(0.05, this.clock.getDelta() || 0.016);
    this.sync();
    if (!this.running || !this.scene) return;
    if (PLAY_MODES.has(this.mode) && this.play) this.play.tick(dt, t);
    this.tickExistingIdle(dt, t);
    this.tickJuice(dt, t);
    if (this.actors.books) {
      this.actors.books.forEach((b, i) => {
        b.position.y = 1.15 + Math.sin(t * 1.2 + i) * 0.18;
        b.rotation.y += 0.004;
      });
    }
    if (this.actors.lines) {
      this.actors.lines.forEach((line) => {
        line.position.z += 6 * dt;
        if (line.position.z > 6) line.position.z -= 42;
      });
    }
    if (this.mode === "stack" && this.actors.mover && this.actors.mover.visible) {
      const s = this.snapshot().stack;
      if (!s || !s.running) {
        this.actors.mover.position.x = Math.sin(t * 1.4) * 0.85;
      }
      this.actors.mover.position.y += Math.sin(t * 3) * 0.002;
    }
    if (this.running && this.mode === "pinball" && this.actors.ball && this.actors.bumpers) {
      if (this.actors.pinballBusy) {
        if (this.actors.ballVel.lengthSq() < 0.01) this.actors.ballVel.set((Math.random() - 0.5) * 2.2, 0, -4.2);
        this.actors.ball.position.addScaledVector(this.actors.ballVel, dt);
        this.actors.ballVel.z += 1.8 * dt;
        if (this.actors.ball.position.x < -1.55 || this.actors.ball.position.x > 1.55) this.actors.ballVel.x *= -1;
        if (this.actors.ball.position.z < -2.3) this.actors.ballVel.z *= -1;
        this.actors.bumpers.forEach((bp) => {
          const dx = this.actors.ball.position.x - bp.position.x;
          const dz = this.actors.ball.position.z - bp.position.z;
          if (Math.hypot(dx, dz) < 0.5) {
            this.actors.ballVel.x = dx * 4;
            this.actors.ballVel.z = Math.abs(dz) * 4 + 1.2;
            bp.scale.setScalar(1.12);
          } else bp.scale.lerp(new THREE.Vector3(1, 1, 1), 0.15);
        });
        if (this.actors.ball.position.z > 2.55) {
          this.actors.ball.position.set(0, 0.95, 2.15);
          this.actors.ballVel.set(0, 0, 0);
        }
      } else {
        this.actors.ball.position.set(0, 0.95, 2.15);
        this.actors.ballVel.set(0, 0, 0);
      }
      if (this.actors.ballShadow) {
        this.actors.ballShadow.position.x = this.actors.ball.position.x;
        this.actors.ballShadow.position.z = this.actors.ball.position.z;
      }
    }
    if (this.running && this.mode === "plinko" && this.actors.coin) {
      if (this.actors.plinkoBusy) {
        this.actors.coin.position.y -= 1.8 * dt;
        this.actors.coin.position.x += Math.sin(t * 9) * 0.4 * dt * 8;
        this.actors.coin.rotation.z += 4 * dt;
        if (this.actors.coin.position.y < 0.7) this.actors.coin.position.set(0, 5.15, 0.18);
      } else {
        this.actors.coin.position.set(0, 5.15, 0.18);
      }
    }
    if (this.actors.drums && this.actors.spinSlot) this.actors.drums.forEach((d) => { d.rotation.x += 0.35; });
    if (this.actors.dial && this.actors.spinGasha) this.actors.dial.rotation.z += 0.3;
    if (this.actors.gcaps) this.actors.gcaps.forEach((c, i) => { c.rotation.y += 0.01; c.position.y += Math.sin(t * 2 + i) * 0.002; });
    if (this.actors.orbs) this.actors.orbs.forEach((o, i) => { o.position.y = 1.62 + Math.abs(Math.sin(t * 2 + i)) * 0.7; });
    if (this.actors.bottles) this.actors.bottles.forEach((b, i) => {
      b.position.set(Math.cos(t + i * 2.1) * 1.85, 1.25, Math.sin(t + i * 2.1) * 1.85);
    });
    if (this.actors.balloons) this.actors.balloons.forEach((b, i) => { b.position.y += Math.sin(t * 1.4 + i) * 0.004; });
    if (this.actors.pinata && this.mode === "pinata") this.actors.pinata.rotation.y = Math.sin(t * 0.8) * 0.12;
    if (this.actors.idleBooks && this.mode === "catch") {
      this.actors.idleBooks.forEach((b, i) => {
        if (!b.visible) return;
        b.position.z += 1.4 * dt;
        b.rotation.y += 0.01;
        if (b.position.z > 2.2) b.position.z = -8 - i;
      });
    }
    if (!this.running || !this.scene || !this.camera) return;
    this.renderer.render(this.scene, this.camera);
  }

  tickJuice(dt, t) {
    if (!this.running || !this.scene) return;
    const shake = Juice.tickShake(dt);
    if (this.camera && this.camBase) {
      const follow = this.mode === "lorong" || this.mode === "lompat";
      if (follow) {
        this.camera.position.x += (Math.random() - 0.5) * shake;
        this.camera.position.y += (Math.random() - 0.5) * shake * 0.6;
      } else {
        this.camera.position.x = this.camBase.x + Math.sin(t * 0.7) * 0.08 + (Math.random() - 0.5) * shake;
        this.camera.position.y = this.camBase.y + Math.sin(t * 1.1) * 0.05 + (Math.random() - 0.5) * shake * 0.6;
        this.camera.position.z = this.camBase.z + Math.cos(t * 0.55) * 0.06;
      }
    }
    this.motes.forEach((m, i) => {
      m.position.y += Math.sin(t * 1.4 + m.userData.seed) * 0.004;
      m.position.x += Math.cos(t * 0.6 + i) * 0.003;
      m.rotation.y += 0.02;
      if (m.position.y > 4.2) m.position.y = 0.3;
    });
    this.bits = this.bits.filter((bit) => {
      bit.userData.life -= dt;
      bit.userData.vel.y -= 8 * dt;
      bit.position.addScaledVector(bit.userData.vel, dt);
      bit.rotation.x += 4 * dt;
      bit.scale.multiplyScalar(0.98);
      if (bit.userData.life <= 0) {
        this.scene.remove(bit);
        return false;
      }
      return true;
    });
    this.squash.forEach((obj) => obj.scale.lerp(new THREE.Vector3(1, 1, 1), 0.16));
  }

  tickExistingIdle(dt, t) {
    if (!this.running) return;
    if (this.mode === "pinball") {
      (this.actors.bumpers || []).forEach((bp, i) => {
        const pulse = 1 + Math.sin(t * 3.2 + i) * 0.08;
        if (!this.actors.pinballBusy) bp.scale.setScalar(pulse);
        bp.rotation.y += 0.4 * dt;
      });
      if (this.actors.ball && !this.actors.pinballBusy) {
        this.actors.ball.position.y = 0.95 + Math.sin(t * 3) * 0.05;
        this.actors.ball.rotation.y += 1.2 * dt;
      }
    }
    if (this.mode === "pinata" && this.actors.pinata) {
      this.actors.pinata.position.y = Math.sin(t * 2.1) * 0.08;
      this.actors.pinata.rotation.z = Math.sin(t * 2.4) * 0.16;
    }
    if (this.mode === "claw" && this.actors.claw) {
      this.actors.claw.rotation.z = Math.sin(t * 1.8) * 0.08;
      this.actors.claw.position.y += Math.sin(t * 2.2) * 0.004;
      (this.actors.caps || []).forEach((c, i) => {
        c.rotation.y += 0.4 * dt;
        c.position.y = 0.62 + Math.sin(t * 2 + i) * 0.03;
      });
    }
    if (this.mode === "cookie") {
      if (this.actors.cookieL) this.actors.cookieL.rotation.z = Math.sin(t * 1.6) * 0.06;
      if (this.actors.cookieR) this.actors.cookieR.rotation.z = -Math.sin(t * 1.6) * 0.06;
    }
    if (this.mode === "plinko") {
      (this.actors.pegs || []).forEach((p, i) => p.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.08));
      if (this.actors.coin && !this.actors.plinkoBusy) {
        this.actors.coin.position.y = 5.15 + Math.sin(t * 3.4) * 0.08;
        this.actors.coin.rotation.z += 1.6 * dt;
      }
    }
    if (this.mode === "slot" && this.actors.drums && !this.actors.spinSlot) {
      this.actors.drums.forEach((d, i) => { d.rotation.x += (0.25 + i * 0.05) * dt; });
      if (this.actors.lever) this.actors.lever.rotation.z = Math.sin(t * 1.5) * 0.08;
    }
    if (this.mode === "gasha") {
      if (this.actors.dial && !this.actors.spinGasha) this.actors.dial.rotation.z += 0.4 * dt;
    }
    if (this.mode === "race") {
      (this.actors.racers || []).forEach((r, i) => {
        r.position.y = 0.4 + Math.sin(t * 6 + i) * 0.05;
        r.rotation.y = Math.sin(t * 2 + i) * 0.08;
      });
    }
    if (this.mode === "whack") {
      (this.actors.holes || []).forEach((h, i) => { h.scale.setScalar(1 + Math.sin(t * 2.4 + i) * 0.05); });
    }
    if (this.mode === "safe" && this.actors.dial) this.actors.dial.rotation.z += 0.25 * dt;
    if (this.mode === "scratch" && this.actors.scratch) {
      this.actors.scratch.rotation.y = Math.sin(t * 1.2) * 0.08;
      this.actors.scratch.position.y = 1.55 + Math.sin(t * 1.8) * 0.04;
    }
    if (this.mode === "stack" && this.actors.mover && this.actors.mover.visible) {
      this.actors.mover.rotation.y = Math.sin(t * 1.6) * 0.08;
    }
    if (this.mode === "catch" && this.actors.basket) {
      this.actors.basket.position.y = 0.44 + Math.sin(t * 3) * 0.03;
    }
    if (this.mode === "soup") {
      (this.actors.bottles || []).forEach((b) => { b.rotation.y += 0.8 * dt; });
    }
  }

  probe() {
    const pts = [];
    const grab = (obj) => {
      if (!obj || !obj.position) return;
      pts.push(+obj.position.x.toFixed(3), +obj.position.y.toFixed(3), +obj.position.z.toFixed(3), +(obj.rotation.y || 0).toFixed(3));
    };
    grab(this.camera);
    this.motes.slice(0, 4).forEach(grab);
    Object.values(this.actors).forEach((v) => {
      if (v && v.position) grab(v);
      if (Array.isArray(v)) v.slice(0, 3).forEach(grab);
    });
    const play = this.play && PLAY_MODES.has(this.mode) ? this.play.probe() : null;
    return { mode: this.mode, t: this.clock.getElapsedTime(), pts, play, motes: this.motes.length };
  }
}

const stage = new ThreeStage();
window.ThreeStage = {
  mount: (mode) => stage.mount(mode),
  stop: () => stage.stop(),
  dispose: () => stage.dispose(),
  isVisual: (mode) => VISUAL.has(mode),
  act: (name) => stage.play && stage.play.act(name),
  probe: () => stage.probe(),
  ready: true,
};
window.dispatchEvent(new Event("three-ready"));
