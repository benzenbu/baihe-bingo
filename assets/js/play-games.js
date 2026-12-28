import { Juice } from "./juice.js";

export const PLAY_MODES = new Set([
  "lorong", "tebas", "basket", "bowling", "golf", "ketapel", "biliar", "lompat", "plinko3d",
]);

const PAL = {
  mist: 0xe6eef1, mint: 0x49a37f, mint2: 0x59b99d, mintMid: 0x3b8c6c, mintDeep: 0x236b55,
  sand: 0xb8a378, sand2: 0xd2bc8e, sandSoft: 0xf3efe4, slate: 0x6b8e9b, slateDeep: 0x2e4f5b,
  ink: 0x242b2d, white: 0xffffff, cream: 0xf7f1e7, paper: 0xf7fafb,
};

function mat(THREE, color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: opts.roughness ?? 0.42, metalness: opts.metalness ?? 0.12,
    transparent: !!opts.transparent, opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 0,
    map: opts.map || null,
  });
}
function phys(THREE, color, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: opts.roughness ?? 0.28, metalness: opts.metalness ?? 0.18,
    clearcoat: opts.clearcoat ?? 0.55, transparent: !!opts.transparent, opacity: opts.opacity ?? 1,
  });
}
function shadow(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
function bookMesh(THREE, color, w = 0.72, h = 0.16, d = 0.5) {
  const g = new THREE.Group();
  const cover = shadow(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(THREE, color, { roughness: 0.34 })));
  const pages = shadow(new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, h * 0.58, d * 0.9), mat(THREE, PAL.cream, { roughness: 0.72 })));
  pages.position.set(w * 0.035, 0, d * 0.03);
  const spine = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.07, h * 1.04, d * 1.02), mat(THREE, PAL.mintDeep)));
  spine.position.x = -w * 0.48;
  g.add(cover, pages, spine);
  return g;
}
function canvasTex(THREE, draw, w = 256, h = 256) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export class PlayGames {
  constructor(stage, THREE) {
    this.stage = stage;
    this.THREE = THREE;
    this.mode = "";
    this.state = {};
    this.ptr = { down: false, x: 0, y: 0, sx: 0, sy: 0, t: 0, path: [] };
    this.hold = 0;
  }

  api() {
    return window.P52 || {};
  }

  hud() {
    if (this.api().playHud) this.api().playHud(this.state);
  }

  win(note) {
    if (this.state.won) return;
    this.state.won = true;
    this.state.running = false;
    Juice.sfx("fanfare");
    Juice.pop("MENANG!");
    this.stage.juiceShake(0.28);
    if (this.api().playWin) this.api().playWin(note || "Hadiah Arcade 3D");
  }

  lose(note) {
    if (this.state.won || this.state.lost) return;
    this.state.lost = true;
    this.state.running = false;
    Juice.sfx("bounce");
    Juice.pop(note || "Coba lagi");
    if (this.api().playLose) this.api().playLose(note || "Ronde selesai");
  }

  score(n, label) {
    this.state.score = (this.state.score || 0) + n;
    Juice.pop(label || ("+" + n));
    Juice.sfx("chime");
    this.hud();
  }

  burst(pos, color = PAL.mint2, n = 14) {
    this.stage.juiceBurst(pos, color, n);
  }

  build(mode) {
    this.mode = mode;
    this.state = { running: true, score: 0, won: false, lost: false };
    this.hold = 0;
    const builders = {
      lorong: () => this.buildLorong(),
      tebas: () => this.buildTebas(),
      basket: () => this.buildBasket(),
      bowling: () => this.buildBowling(),
      golf: () => this.buildGolf(),
      ketapel: () => this.buildKetapel(),
      biliar: () => this.buildBiliar(),
      lompat: () => this.buildLompat(),
      plinko3d: () => this.buildPlinko3d(),
    };
    (builders[mode] || builders.lorong)();
    this.hud();
  }

  laneX(lane) {
    return (lane - 1) * 1.55;
  }

  buildLorong() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 62;
    s.camera.position.set(0, 2.55, 6.4);
    s.camera.lookAt(0, 1.05, -4);
    s.camera.updateProjectionMatrix();
    const floorTex = canvasTex(THREE, (ctx, w, h) => {
      ctx.fillStyle = "#d5e2e7";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#c5d6dc";
      ctx.fillRect(w * 0.32, 0, 4, h);
      ctx.fillRect(w * 0.66, 0, 4, h);
      ctx.fillStyle = "#49A37F";
      ctx.fillRect(0, 0, 10, h);
      ctx.fillRect(w - 10, 0, 10, h);
    }, 256, 512);
    floorTex.repeat.set(1, 18);
    const floor = shadow(new THREE.Mesh(new THREE.PlaneGeometry(6.4, 52), mat(THREE, PAL.white, { map: floorTex, roughness: 0.82 })));
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -16;
    s.scene.add(floor);
    this.state.floorTex = floorTex;
    for (let i = 0; i < 14; i++) {
      const z = -i * 3.4;
      [-3.35, 3.35].forEach((x) => {
        const shelf = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.4, 2.8), mat(THREE, PAL.slateDeep, { roughness: 0.55 })));
        shelf.position.set(x, 1.7, z);
        s.scene.add(shelf);
        for (let r = 0; r < 4; r++) {
          const bk = bookMesh(THREE, [PAL.mint, PAL.sand, PAL.slate][(i + r) % 3], 0.28, 0.46, 0.2);
          bk.rotation.z = Math.PI / 2;
          bk.position.set(x + (x < 0 ? 0.22 : -0.22), 0.55 + r * 0.7, z);
          s.scene.add(bk);
        }
      });
    }
    const runner = bookMesh(THREE, PAL.mint, 0.7, 0.28, 0.95);
    runner.position.set(0, 0.42, 2.1);
    s.root.add(runner);
    this.state.player = runner;
    this.state.lane = 1;
    this.state.jump = 0;
    this.state.vy = 0;
    this.state.dist = 0;
    this.state.coins = 0;
    this.state.goal = 10;
    this.state.items = [];
    this.state.speed = 7.2;
    this.state.spawn = 0;
    this.spawnLorong(true);
  }

  spawnLorong(seed) {
    const THREE = this.THREE;
    const n = seed ? 8 : 1;
    for (let k = 0; k < n; k++) {
      const z = seed ? -6 - k * 5.2 : -28;
      const lane = Math.floor(Math.random() * 3);
      const coin = Math.random() > 0.38;
      if (coin) {
        const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 18), phys(THREE, PAL.sand, { metalness: 0.72 })));
        c.rotation.x = Math.PI / 2;
        c.material = phys(THREE, PAL.sand, { metalness: 0.78 });
        c.position.set(this.laneX(lane), 0.85, z);
        c.userData = { kind: "coin", lane };
        this.stage.root.add(c);
        this.state.items.push(c);
      } else {
        const obs = shadow(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 0.55), mat(THREE, PAL.sand, { roughness: 0.5 })));
        obs.position.set(this.laneX(lane), 0.32, z);
        obs.userData = { kind: "obs", lane };
        this.stage.root.add(obs);
        this.state.items.push(obs);
        const stack = bookMesh(THREE, PAL.slate, 0.7, 0.16, 0.46);
        stack.position.set(this.laneX(lane), 0.68, z);
        stack.userData = { kind: "deco" };
        this.stage.root.add(stack);
        obs.userData.stack = stack;
      }
    }
  }

  tickLorong(dt, t) {
    const st = this.state;
    if (!st.player) return;
    const targetX = this.laneX(st.lane);
    st.player.position.x += (targetX - st.player.position.x) * Math.min(1, dt * 12);
    if (st.jump > 0 || st.vy) {
      st.vy -= 18 * dt;
      st.player.position.y += st.vy * dt;
      if (st.player.position.y <= 0.42) {
        st.player.position.y = 0.42;
        st.vy = 0;
        st.jump = 0;
        st.player.scale.set(1.12, 0.86, 1.12);
        Juice.sfx("bounce");
      }
    } else {
      st.player.position.y = 0.42 + Math.sin(t * 10) * 0.04;
      st.player.scale.lerp(new this.THREE.Vector3(1, 1, 1), 0.18);
    }
    st.player.rotation.z = (targetX - st.player.position.x) * -0.18;
    st.player.rotation.y = Math.sin(t * 8) * 0.08;
    if (!st.running) return;
    st.dist += st.speed * dt;
    st.speed = Math.min(12, 7.2 + st.dist * 0.012);
    if (st.floorTex) st.floorTex.offset.y -= st.speed * dt * 0.08;
    st.spawn += dt;
    if (st.spawn > 0.85) {
      st.spawn = 0;
      this.spawnLorong(false);
    }
    st.items.forEach((it) => {
      it.position.z += st.speed * dt;
      if (it.userData.stack) it.userData.stack.position.z = it.position.z;
      if (it.userData.kind === "coin") {
        it.rotation.z += 3.4 * dt;
        it.position.y = 0.85 + Math.sin(t * 4 + it.position.z) * 0.12;
      }
      const dz = Math.abs(it.position.z - st.player.position.z);
      const dx = Math.abs(it.position.x - st.player.position.x);
      if (dz < 0.7 && dx < 0.7 && !it.userData.hit) {
        if (it.userData.kind === "coin") {
          it.userData.hit = true;
          it.visible = false;
          st.coins += 1;
          this.score(1, "+1");
          this.burst(it.position, PAL.sand, 12);
          if (st.coins >= st.goal) this.win("Lorong perpustakaan · " + st.coins + " koin");
        } else if (st.player.position.y < 0.95) {
          it.userData.hit = true;
          this.stage.juiceShake(0.22);
          this.burst(st.player.position, PAL.slate, 10);
          Juice.sfx("strike");
          st.player.scale.set(1.2, 0.7, 1.2);
        }
      }
      if (it.position.z > 6) {
        it.visible = false;
        if (it.userData.stack) it.userData.stack.visible = false;
      }
    });
    this.stage.camera.position.x += (st.player.position.x * 0.25 - this.stage.camera.position.x) * 0.08;
  }

  actLorong(dir) {
    if (!this.state.running || !this.state.player) return;
    if (dir === "left") this.state.lane = Math.max(0, this.state.lane - 1);
    if (dir === "right") this.state.lane = Math.min(2, this.state.lane + 1);
    if (dir === "jump" && this.state.player.position.y <= 0.45) {
      this.state.vy = 7.4;
      this.state.jump = 1;
      this.state.player.scale.set(0.88, 1.18, 0.88);
      Juice.sfx("whoosh");
    }
    Juice.sfx("pop");
  }

  buildTebas() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 58;
    s.camera.position.set(0, 2.35, 7.1);
    s.camera.lookAt(0, 1.85, 0);
    s.camera.updateProjectionMatrix();
    const table = shadow(new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.28, 4.4), mat(THREE, PAL.sand, { roughness: 0.55 })));
    table.position.set(0, 0.14, 0);
    s.scene.add(table);
    this.state.flyers = [];
    this.state.halves = [];
    this.state.spawn = 0.8;
    this.spawnFlyer();
    this.spawnFlyer();
    this.spawnFlyer();
    this.state.goal = 10;
    this.state.sliced = 0;
    this.state.combo = 0;
    this.state.comboT = 0;
    const canvas = document.getElementById("slashCanvas");
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvas.classList.add("on");
    }
  }

  spawnFlyer() {
    const THREE = this.THREE;
    const bomb = Math.random() < 0.14;
    let obj;
    if (bomb) {
      obj = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), phys(THREE, 0x2a3336, { metalness: 0.4 })));
      obj.userData.bomb = true;
    } else if (Math.random() < 0.35) {
      obj = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.7, 12), mat(THREE, PAL.sand2, { emissive: PAL.sand, emissiveIntensity: 0.35 })));
      obj.userData.scroll = true;
    } else {
      obj = bookMesh(THREE, [PAL.mint, PAL.slate, PAL.sand][Math.floor(Math.random() * 3)], 0.92, 0.24, 0.64);
    }
    obj.position.set((Math.random() - 0.5) * 3.2, 0.7, (Math.random() - 0.5) * 0.6);
    obj.userData.vel = new THREE.Vector3((Math.random() - 0.5) * 1.8, 5.6 + Math.random() * 1.4, (Math.random() - 0.5) * 0.4);
    obj.userData.spin = (Math.random() - 0.5) * 4;
    this.stage.root.add(obj);
    this.state.flyers.push(obj);
  }

  tickTebas(dt, t) {
    const st = this.state;
    const THREE = this.THREE;
    if (st.running) {
      st.spawn += dt;
      if (st.spawn > 0.72) {
        st.spawn = 0;
        this.spawnFlyer();
      }
    }
    st.comboT -= dt;
    if (st.comboT <= 0) st.combo = 0;
    st.flyers.forEach((f) => {
      if (!f.visible) return;
      f.userData.vel.y -= 9.2 * dt;
      f.position.addScaledVector(f.userData.vel, dt);
      f.rotation.y += f.userData.spin * dt;
      f.rotation.x += 0.8 * dt;
      if (f.position.y < -1.2) f.visible = false;
    });
    st.halves.forEach((h) => {
      h.userData.vel.y -= 10 * dt;
      h.position.addScaledVector(h.userData.vel, dt);
      h.rotation.z += 4 * dt;
      if (h.position.y < -1) h.visible = false;
    });
    this.drawSlash();
  }

  drawSlash() {
    const canvas = document.getElementById("slashCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const path = this.ptr.path;
    if (path.length < 2) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(89,185,157,0.92)";
    ctx.shadowColor = "#59B99D";
    ctx.shadowBlur = 16;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(path[0].x, path[0].y);
    for (let i = 1; i < path.length; i++) ctx.lineTo(path[i].x, path[i].y);
    ctx.stroke();
  }

  sliceAt(x, y) {
    const st = this.state;
    if (!st.running) return;
    const THREE = this.THREE;
    const cam = this.stage.camera;
    st.flyers.forEach((f) => {
      if (!f.visible) return;
      const p = f.position.clone().project(cam);
      const sx = (p.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-p.y * 0.5 + 0.5) * window.innerHeight;
      if (Math.hypot(sx - x, sy - y) > 54) return;
      f.visible = false;
      if (f.userData.bomb) {
        this.burst(f.position, 0x2a3336, 18);
        this.stage.juiceShake(0.32);
        this.lose("Bom tinta");
        return;
      }
      const left = bookMesh(THREE, PAL.mint, 0.34, 0.16, 0.48);
      const right = bookMesh(THREE, PAL.sand, 0.34, 0.16, 0.48);
      left.position.copy(f.position);
      right.position.copy(f.position);
      left.userData.vel = new THREE.Vector3(-1.6, 2.2, 0.2);
      right.userData.vel = new THREE.Vector3(1.6, 2.2, -0.2);
      this.stage.root.add(left, right);
      st.halves.push(left, right);
      this.burst(f.position, PAL.mint2, 16);
      Juice.sfx("slash");
      st.combo += 1;
      st.comboT = 0.8;
      st.sliced += 1;
      this.score(10 * st.combo, st.combo > 1 ? "COMBO x" + st.combo : "+10");
      if (st.sliced >= st.goal) this.win("Tebas buku · " + st.sliced + " tebasan");
    });
  }

  buildBasket() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 62;
    s.camera.position.set(0, 1.85, 6.6);
    s.camera.lookAt(0, 2.05, -2.2);
    s.camera.updateProjectionMatrix();
    const floor = shadow(new THREE.Mesh(new THREE.PlaneGeometry(10, 12), mat(THREE, 0xd7c4a0, { roughness: 0.7 })));
    floor.rotation.x = -Math.PI / 2;
    s.scene.add(floor);
    const board = shadow(new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.1), mat(THREE, PAL.paper)));
    board.position.set(0, 3.15, -3.3);
    s.scene.add(board);
    const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 10, 28), mat(THREE, PAL.sand, { metalness: 0.55, emissive: PAL.sand, emissiveIntensity: 0.25 })));
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 2.55, -2.85);
    s.scene.add(rim);
    const net = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.28, 0.55, 12, 1, true), mat(THREE, PAL.mint2, { transparent: true, opacity: 0.55 })));
    net.position.set(0, 2.22, -2.85);
    s.scene.add(net);
    const ball = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.22, 22, 16), phys(THREE, PAL.sand2)));
    ball.position.set(0, 0.72, 2.55);
    s.root.add(ball);
    this.state.hoop = rim;
    this.state.net = net;
    this.state.board = board;
    this.state.ball = ball;
    this.state.vel = new THREE.Vector3();
    this.state.flying = false;
    this.state.baskets = 0;
    this.state.goal = 5;
    this.state.power = 0;
    this.makeAimDots();
  }

  makeAimDots() {
    const THREE = this.THREE;
    this.state.dots = [];
    for (let i = 0; i < 10; i++) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat(THREE, PAL.mint2, { emissive: PAL.mint, emissiveIntensity: 0.6 }));
      d.visible = false;
      this.stage.root.add(d);
      this.state.dots.push(d);
    }
  }

  showArc(origin, vel) {
    const dots = this.state.dots || [];
    const p = origin.clone();
    const v = vel.clone();
    dots.forEach((d, i) => {
      v.y -= 9.8 * 0.06;
      p.addScaledVector(v, 0.06);
      d.position.copy(p);
      d.visible = true;
    });
  }

  hideDots() {
    (this.state.dots || []).forEach((d) => { d.visible = false; });
  }

  tickBasket(dt, t) {
    const st = this.state;
    if (!st.ball) return;
    const hx = Math.sin(t * 0.9) * 0.85;
    st.hoop.position.x = hx;
    st.net.position.x = hx;
    st.board.position.x = hx;
    if (st.flying) {
      st.vel.y -= 11.5 * dt;
      st.ball.position.addScaledVector(st.vel, dt);
      st.ball.rotation.x += 6 * dt;
      const dx = st.ball.position.x - st.hoop.position.x;
      const dz = st.ball.position.z - st.hoop.position.z;
      const dy = st.ball.position.y - st.hoop.position.y;
      if (Math.hypot(dx, dz) < 0.38 && Math.abs(dy) < 0.18 && st.vel.y < 0) {
        st.baskets += 1;
        st.flying = false;
        const swish = Math.hypot(dx, dz) < 0.18;
        Juice.pop(swish ? "SWISH!" : "MASUK!");
        Juice.sfx(swish ? "chime" : "bounce");
        this.burst(st.hoop.position, PAL.mint2, 16);
        this.stage.juiceShake(swish ? 0.12 : 0.2);
        this.score(swish ? 3 : 2, "");
        this.resetBall();
        if (st.baskets >= st.goal) this.win("Basket cerita · " + st.baskets + " masuk");
      } else if (Math.hypot(dx, dz) < 0.5 && Math.abs(dy) < 0.12) {
        st.vel.y = Math.abs(st.vel.y) * 0.45;
        st.vel.x += dx * 2;
        Juice.sfx("bounce");
        Juice.pop("RIM!");
      }
      if (st.ball.position.y < 0.22 || st.ball.position.z < -4.2) {
        st.flying = false;
        Juice.sfx("bounce");
        this.resetBall();
      }
    } else {
      st.ball.position.set(0, 0.72 + Math.sin(t * 3) * 0.04, 2.55);
      st.ball.rotation.y += 0.6 * dt;
    }
  }

  resetBall() {
    this.state.ball.position.set(0, 0.72, 2.55);
    this.state.vel.set(0, 0, 0);
    this.hideDots();
  }

  shootBasket(power, aimX) {
    const st = this.state;
    if (!st.running || st.flying) return;
    st.flying = true;
    const p = Math.max(0.45, Math.min(1, power));
    st.vel.set(aimX * 2.4, 6.2 + p * 3.4, -7.4 - p * 2.2);
    Juice.sfx("whoosh");
    this.hideDots();
  }

  buildBowling() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 58;
    s.camera.position.set(0, 2.35, 7.2);
    s.camera.lookAt(0, 0.6, -4);
    s.camera.updateProjectionMatrix();
    const lane = shadow(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 16), mat(THREE, 0xe8d7b0, { roughness: 0.38 })));
    lane.position.set(0, 0.06, -3.2);
    s.scene.add(lane);
    [-1.45, 1.45].forEach((x) => {
      const gutter = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 16), mat(THREE, PAL.slateDeep)));
      gutter.position.set(x, 0.02, -3.2);
      s.scene.add(gutter);
    });
    const ball = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 18), phys(THREE, PAL.mint2, { metalness: 0.35 })));
    ball.position.set(0, 0.34, 3.6);
    s.root.add(ball);
    this.state.ball = ball;
    this.state.vel = new THREE.Vector3();
    this.state.rolling = false;
    this.state.aim = 0;
    this.state.throws = 0;
    this.state.pinsDown = 0;
    this.state.pins = [];
    const spots = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c <= r; c++) spots.push([(c - r / 2) * 0.42, -8.4 - r * 0.4]);
    }
    spots.forEach(([x, z], i) => {
      const pin = new THREE.Group();
      const body = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.72, 12), mat(THREE, PAL.paper)));
      body.position.y = 0.42;
      const cap = bookMesh(THREE, [PAL.mint, PAL.sand, PAL.slate][i % 3], 0.28, 0.1, 0.22);
      cap.position.y = 0.82;
      pin.add(body, cap);
      pin.position.set(x, 0.12, z);
      pin.userData = { up: true, vx: 0, vz: 0, vr: 0 };
      s.root.add(pin);
      this.state.pins.push(pin);
    });
    this.makeAimDots();
  }

  tickBowling(dt, t) {
    const st = this.state;
    if (!st.ball) return;
    if (!st.rolling) {
      st.ball.position.set(st.aim, 0.34 + Math.sin(t * 3) * 0.03, 3.6);
      st.ball.rotation.y += dt;
      this.showArc(st.ball.position, new this.THREE.Vector3(st.aim * 0.15, 0, -8));
    } else {
      st.ball.position.addScaledVector(st.vel, dt);
      st.ball.rotation.x -= 8 * dt;
      st.vel.multiplyScalar(0.992);
      if (Math.abs(st.ball.position.x) > 1.25) st.vel.x *= -0.4;
      st.pins.forEach((pin) => {
        if (!pin.userData.up) {
          pin.rotation.x += pin.userData.vr * dt;
          pin.position.x += pin.userData.vx * dt;
          pin.position.z += pin.userData.vz * dt;
          return;
        }
        const dx = pin.position.x - st.ball.position.x;
        const dz = pin.position.z - st.ball.position.z;
        if (Math.hypot(dx, dz) < 0.42) {
          pin.userData.up = false;
          pin.userData.vx = dx * 4 + st.vel.x;
          pin.userData.vz = -2.4;
          pin.userData.vr = 6;
          st.pinsDown += 1;
          this.burst(pin.position, PAL.sand, 8);
          Juice.sfx("strike");
          this.stage.juiceShake(0.16);
        }
      });
      if (st.ball.position.z < -10.2 || st.vel.length() < 0.4) this.endBowlThrow();
    }
  }

  endBowlThrow() {
    const st = this.state;
    if (!st.rolling) return;
    st.rolling = false;
    st.throws += 1;
    const standing = st.pins.filter((p) => p.userData.up).length;
    if (standing === 0) {
      Juice.pop("STRIKE!");
      Juice.sfx("fanfare");
      this.stage.juiceShake(0.34);
      this.win("Bowling · STRIKE");
      return;
    }
    Juice.pop(st.pinsDown + " pin");
    if (st.throws >= 2) this.win("Bowling · " + st.pinsDown + " pin buku");
    else {
      st.ball.position.set(0, 0.34, 3.6);
      st.vel.set(0, 0, 0);
      this.hud();
    }
  }

  rollBowl(power) {
    const st = this.state;
    if (!st.running || st.rolling) return;
    st.rolling = true;
    const p = Math.max(0.5, Math.min(1, power || 0.85));
    st.vel.set(st.aim * 0.35, 0, -9.5 * p);
    this.hideDots();
    Juice.sfx("whoosh");
  }

  buildGolf() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 58;
    s.camera.position.set(0.2, 3.8, 7.1);
    s.camera.lookAt(0, 0.35, -1.2);
    s.camera.updateProjectionMatrix();
    const green = shadow(new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.16, 8.2), mat(THREE, 0x6fb392, { roughness: 0.7 })));
    green.position.y = 0.08;
    s.scene.add(green);
    [[-3.1, 0], [3.1, 0]].forEach(([x]) => {
      const shelf = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.8, 7.6), mat(THREE, PAL.slateDeep)));
      shelf.position.set(x * 0.82, 0.9, 0);
      s.scene.add(shelf);
    });
    const bumper = bookMesh(THREE, PAL.sand, 0.9, 0.22, 0.6);
    bumper.position.set(-1.1, 0.28, -0.6);
    s.scene.add(bumper);
    const bumper2 = bookMesh(THREE, PAL.slate, 0.8, 0.22, 0.55);
    bumper2.position.set(1.15, 0.28, -1.4);
    s.scene.add(bumper2);
    const bridge = shadow(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 1.6), mat(THREE, PAL.sand2)));
    bridge.position.set(0, 0.22, -2.2);
    s.scene.add(bridge);
    const hole = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 18), mat(THREE, PAL.ink)));
    hole.position.set(0.15, 0.16, -3.3);
    s.scene.add(hole);
    const pole = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 8), mat(THREE, PAL.slateDeep)));
    pole.position.set(0.15, 0.85, -3.3);
    s.scene.add(pole);
    const flag = shadow(new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.32), mat(THREE, PAL.mint, { emissive: PAL.mint, emissiveIntensity: 0.35 })));
    flag.position.set(0.42, 1.28, -3.3);
    s.scene.add(flag);
    const ball = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), phys(THREE, PAL.white)));
    ball.position.set(0, 0.28, 2.8);
    s.root.add(ball);
    this.state.ball = ball;
    this.state.flag = flag;
    this.state.hole = hole;
    this.state.bumpers = [bumper, bumper2];
    this.state.vel = new THREE.Vector3();
    this.state.rolling = false;
    this.state.aim = new THREE.Vector3(0, 0, -1);
    this.state.power = 0;
    this.state.strokes = 0;
    this.makeAimDots();
  }

  tickGolf(dt, t) {
    const st = this.state;
    if (!st.ball) return;
    st.flag.rotation.y = Math.sin(t * 3.2) * 0.45;
    st.flag.position.x = 0.42 + Math.sin(t * 3.2) * 0.04;
    if (st.rolling) {
      st.vel.multiplyScalar(0.985);
      st.ball.position.addScaledVector(st.vel, dt);
      st.ball.rotation.x += st.vel.z * 2 * dt;
      if (Math.abs(st.ball.position.x) > 2.4) st.vel.x *= -0.7;
      if (st.ball.position.z < -3.9 || st.ball.position.z > 3.6) st.vel.z *= -0.7;
      st.bumpers.forEach((b) => {
        const dx = st.ball.position.x - b.position.x;
        const dz = st.ball.position.z - b.position.z;
        if (Math.hypot(dx, dz) < 0.5) {
          st.vel.x = dx * 3;
          st.vel.z = dz * 3;
          Juice.sfx("bounce");
          b.scale.set(1.12, 0.86, 1.12);
        } else b.scale.lerp(new this.THREE.Vector3(1, 1, 1), 0.12);
      });
      const hd = Math.hypot(st.ball.position.x - st.hole.position.x, st.ball.position.z - st.hole.position.z);
      if (hd < 0.24 && st.vel.length() < 3.2) {
        st.rolling = false;
        st.ball.position.set(st.hole.position.x, 0.12, st.hole.position.z);
        Juice.pop("MASUK!");
        this.burst(st.hole.position, PAL.mint2, 18);
        this.win("Golf mini · " + st.strokes + " pukulan");
      } else if (st.vel.length() < 0.12) {
        st.rolling = false;
        st.vel.set(0, 0, 0);
      }
    } else {
      st.ball.position.y = 0.28 + Math.sin(t * 2.4) * 0.02;
      const preview = st.aim.clone().multiplyScalar(2.2 + st.power * 4);
      this.showArc(st.ball.position, preview);
    }
  }

  puttGolf() {
    const st = this.state;
    if (!st.running || st.rolling) return;
    st.rolling = true;
    st.strokes += 1;
    const p = Math.max(0.28, Math.min(1, st.power || 0.62));
    st.vel.copy(st.aim).setLength(3.2 + p * 5.4);
    st.vel.y = 0;
    this.hideDots();
    Juice.sfx("whoosh");
    this.hud();
  }

  buildKetapel() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 56;
    s.camera.position.set(0.15, 2.35, 8.4);
    s.camera.lookAt(0, 1.15, -1.6);
    s.camera.updateProjectionMatrix();
    const base = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 1.05, 10), mat(THREE, PAL.sand)));
    base.position.set(0, 0.52, 3.55);
    s.scene.add(base);
    const forkL = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.7, 8), mat(THREE, PAL.sand2)));
    forkL.position.set(-0.2, 1.22, 3.55);
    forkL.rotation.z = 0.4;
    const forkR = forkL.clone();
    forkR.position.set(0.2, 1.22, 3.55);
    forkR.rotation.z = -0.4;
    s.scene.add(forkL, forkR);
    const ball = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 16), phys(THREE, 0xd5eef0, { metalness: 0.4 })));
    ball.position.set(0, 1.18, 3.4);
    s.root.add(ball);
    this.state.ball = ball;
    this.state.vel = new THREE.Vector3();
    this.state.flying = false;
    this.state.aim = new THREE.Vector3(0, 0.2, -1);
    this.state.blocks = [];
    this.state.goals = [];
    this.state.shots = 0;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4 - row; col++) {
        const bk = bookMesh(THREE, [PAL.mint, PAL.sand, PAL.slate][(row + col) % 3], 0.7, 0.22, 0.48);
        bk.position.set((col - (3 - row) / 2) * 0.74, 0.28 + row * 0.28, -3.15);
        bk.userData = { vy: 0, fallen: false };
        s.root.add(bk);
        this.state.blocks.push(bk);
      }
    }
    [-0.7, 0.7].forEach((x) => {
      const medal = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 20), mat(THREE, 0xe0c27a, { metalness: 0.55, roughness: 0.28, emissive: PAL.sand, emissiveIntensity: 0.55 })));
      medal.rotation.x = Math.PI / 2;
      medal.position.set(x, 1.55, -3.15);
      medal.userData = { vy: 0, down: false };
      s.root.add(medal);
      this.state.goals.push(medal);
    });
    this.makeAimDots();
  }

  tickKetapel(dt, t) {
    const st = this.state;
    if (!st.ball) return;
    st.goals.forEach((m) => {
      m.rotation.z += 1.4 * dt;
      m.position.y += Math.sin(t * 3 + m.position.x) * 0.003;
    });
    if (!st.flying) {
      st.ball.position.set(st.aim.x * 0.4, 1.18 + Math.sin(t * 4) * 0.04, 3.4 + st.aim.z * 0.1);
      this.showArc(st.ball.position, st.aim.clone().setLength(8));
    } else {
      st.vel.y -= 12 * dt;
      st.ball.position.addScaledVector(st.vel, dt);
      st.ball.rotation.x += 8 * dt;
      st.blocks.forEach((bk) => {
        if (bk.userData.fallen) {
          bk.userData.vy -= 12 * dt;
          bk.position.y += bk.userData.vy * dt;
          bk.rotation.z += 2 * dt;
          if (bk.position.y < 0.16) bk.position.y = 0.16;
          return;
        }
        if (bk.position.distanceTo(st.ball.position) < 0.55) {
          bk.userData.fallen = true;
          bk.userData.vy = 2.2;
          this.burst(bk.position, PAL.sand, 10);
          Juice.sfx("strike");
          this.stage.juiceShake(0.2);
        }
      });
      st.goals.forEach((m) => {
        if (m.userData.down) {
          m.userData.vy -= 12 * dt;
          m.position.y += m.userData.vy * dt;
          if (m.position.y < 0.2) {
            m.position.y = 0.2;
            m.userData.vy = 0;
          }
          return;
        }
        if (m.position.distanceTo(st.ball.position) < 0.5 || st.blocks.filter((b) => b.userData.fallen).length >= 6) {
          m.userData.down = true;
          m.userData.vy = 1.4;
          Juice.pop("TARGET!");
          this.burst(m.position, PAL.sand, 14);
        }
      });
      if (st.goals.every((m) => m.userData.down)) this.win("Ketapel · medali jatuh");
      if (st.ball.position.y < 0.15 || st.ball.position.z < -6) {
        st.flying = false;
        st.ball.position.set(0, 1.18, 3.4);
        st.vel.set(0, 0, 0);
      }
    }
  }

  launchKetapel(power) {
    const st = this.state;
    if (!st.running || st.flying) return;
    st.flying = true;
    st.shots += 1;
    const p = Math.max(0.45, Math.min(1, power || 0.8));
    st.vel.copy(st.aim).setLength(8 + p * 6);
    this.hideDots();
    Juice.sfx("whoosh");
  }

  buildBiliar() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 52;
    s.camera.position.set(0, 6.4, 4.8);
    s.camera.lookAt(0, 0.4, 0);
    s.camera.updateProjectionMatrix();
    const table = shadow(new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 7.4), mat(THREE, PAL.mintMid, { roughness: 0.55 })));
    table.position.y = 0.4;
    s.scene.add(table);
    const felt = shadow(new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.04, 6.95), mat(THREE, 0x4ea888, { roughness: 0.62 })));
    felt.position.y = 0.53;
    s.scene.add(felt);
    [[-2.2, 0], [2.2, 0]].forEach(([x]) => {
      const rail = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 7.4), mat(THREE, PAL.sand)));
      rail.position.set(x, 0.62, 0);
      s.scene.add(rail);
    });
    [[0, -3.6], [0, 3.6]].forEach(([x, z]) => {
      const rail = shadow(new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.28, 0.22), mat(THREE, PAL.sand)));
      rail.position.set(x, 0.62, z);
      s.scene.add(rail);
    });
    this.state.pockets = [[-2, -3.4], [2, -3.4], [-2, 0], [2, 0], [-2, 3.4], [2, 3.4]];
    this.state.pockets.forEach(([x, z]) => {
      const p = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 14), mat(THREE, PAL.ink)));
      p.position.set(x, 0.52, z);
      s.scene.add(p);
    });
    const cue = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), phys(THREE, PAL.white)));
    cue.position.set(0, 0.7, 2.2);
    s.root.add(cue);
    this.state.cue = cue;
    this.state.balls = [{ mesh: cue, vx: 0, vz: 0, cue: true, sunk: false }];
    const colors = [PAL.mint, PAL.sand, PAL.slate, PAL.mintDeep, PAL.sand2, 0x8fb9c4];
    for (let i = 0; i < 6; i++) {
      const mesh = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), phys(THREE, colors[i])));
      mesh.position.set((i % 3) * 0.36 - 0.36, 0.7, -1.4 - Math.floor(i / 3) * 0.34);
      s.root.add(mesh);
      this.state.balls.push({ mesh, vx: 0, vz: 0, sunk: false });
    }
    const stick = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 2.4, 8), mat(THREE, PAL.sand2)));
    stick.rotation.x = Math.PI / 2;
    s.root.add(stick);
    this.state.stick = stick;
    this.state.angle = -Math.PI / 2;
    this.state.sunk = 0;
    this.state.goal = 3;
    this.state.busy = false;
    this.makeAimDots();
  }

  tickBiliar(dt, t) {
    const st = this.state;
    if (!st.cue) return;
    st.stick.position.set(st.cue.position.x - Math.cos(st.angle) * 1.3, 0.78, st.cue.position.z - Math.sin(st.angle) * 1.3);
    st.stick.rotation.y = -st.angle;
    st.stick.rotation.z = Math.sin(t * 2) * 0.04;
    let moving = false;
    st.balls.forEach((b) => {
      if (b.sunk) return;
      b.mesh.position.x += b.vx * dt;
      b.mesh.position.z += b.vz * dt;
      b.mesh.rotation.x += b.vz * 2 * dt;
      b.vx *= 0.985;
      b.vz *= 0.985;
      if (Math.abs(b.vx) + Math.abs(b.vz) > 0.08) moving = true;
      if (b.mesh.position.x < -1.9 || b.mesh.position.x > 1.9) b.vx *= -0.92;
      if (b.mesh.position.z < -3.25 || b.mesh.position.z > 3.25) b.vz *= -0.92;
      b.mesh.position.x = Math.max(-1.95, Math.min(1.95, b.mesh.position.x));
      b.mesh.position.z = Math.max(-3.3, Math.min(3.3, b.mesh.position.z));
      st.pockets.forEach(([x, z]) => {
        if (Math.hypot(b.mesh.position.x - x, b.mesh.position.z - z) < 0.28) {
          b.sunk = true;
          b.mesh.visible = false;
          if (!b.cue) {
            st.sunk += 1;
            this.score(1, "MASUK!");
            this.burst(b.mesh.position, PAL.mint2, 12);
            if (st.sunk >= st.goal) this.win("Biliar · " + st.sunk + " bola cerita");
          } else {
            b.sunk = false;
            b.mesh.position.set(0, 0.7, 2.2);
            b.vx = b.vz = 0;
            Juice.pop("Cue!");
          }
        }
      });
    });
    for (let i = 0; i < st.balls.length; i++) {
      for (let j = i + 1; j < st.balls.length; j++) {
        const a = st.balls[i];
        const c = st.balls[j];
        if (a.sunk || c.sunk) continue;
        const dx = c.mesh.position.x - a.mesh.position.x;
        const dz = c.mesh.position.z - a.mesh.position.z;
        const d = Math.hypot(dx, dz);
        if (d > 0 && d < 0.32) {
          const nx = dx / d;
          const nz = dz / d;
          const p = (a.vx - c.vx) * nx + (a.vz - c.vz) * nz;
          a.vx -= p * nx; a.vz -= p * nz;
          c.vx += p * nx; c.vz += p * nz;
          const overlap = 0.32 - d;
          a.mesh.position.x -= nx * overlap * 0.5;
          a.mesh.position.z -= nz * overlap * 0.5;
          c.mesh.position.x += nx * overlap * 0.5;
          c.mesh.position.z += nz * overlap * 0.5;
          Juice.sfx("bounce");
        }
      }
    }
    st.busy = moving;
    if (!moving) {
      const dir = new this.THREE.Vector3(Math.cos(st.angle), 0, Math.sin(st.angle));
      this.showArc(st.cue.position, dir.multiplyScalar(4));
    } else this.hideDots();
  }

  shootBiliar(power) {
    const st = this.state;
    if (!st.running || st.busy) return;
    const p = Math.max(0.4, Math.min(1, power || 0.8));
    st.cueBall = st.balls[0];
    st.balls[0].vx = Math.cos(st.angle) * (6 + p * 5);
    st.balls[0].vz = Math.sin(st.angle) * (6 + p * 5);
    Juice.sfx("whoosh");
    this.hideDots();
  }

  buildLompat() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 58;
    s.camera.position.set(0, 2.6, 6.2);
    s.camera.lookAt(0, 0.8, -2);
    s.camera.updateProjectionMatrix();
    const waterTex = canvasTex(THREE, (ctx, w, h) => {
      ctx.fillStyle = "#9ec4c8";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(230,238,241,0.55)";
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.arc((i * 40) % w, (i * 28) % h, 16, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    waterTex.repeat.set(6, 6);
    const water = shadow(new THREE.Mesh(new THREE.PlaneGeometry(16, 22), mat(THREE, PAL.white, { map: waterTex, roughness: 0.25, metalness: 0.2 })));
    water.rotation.x = -Math.PI / 2;
    water.position.z = -4;
    s.scene.add(water);
    this.state.waterTex = waterTex;
    this.state.pads = [];
    for (let i = 0; i < 8; i++) {
      const pad = bookMesh(THREE, [PAL.mint, PAL.sand, PAL.slate][i % 3], 1.15, 0.28, 0.9);
      pad.position.set(Math.sin(i * 1.1) * 0.9, 0.28, 2.4 - i * 1.7);
      s.root.add(pad);
      this.state.pads.push(pad);
    }
    const hero = bookMesh(THREE, PAL.mintDeep, 0.55, 0.22, 0.42);
    hero.position.copy(this.state.pads[0].position);
    hero.position.y = 0.58;
    s.root.add(hero);
    this.state.hero = hero;
    this.state.idx = 0;
    this.state.jumps = 0;
    this.state.goal = 6;
    this.state.charging = false;
    this.state.charge = 0;
    this.state.air = false;
    this.state.vel = new THREE.Vector3();
  }

  tickLompat(dt, t) {
    const st = this.state;
    if (!st.hero) return;
    if (st.waterTex) {
      st.waterTex.offset.x = t * 0.04;
      st.waterTex.offset.y = Math.sin(t * 0.6) * 0.05;
    }
    st.pads.forEach((p, i) => {
      p.position.y = 0.28 + Math.sin(t * 1.6 + i) * 0.06;
      p.rotation.y = Math.sin(t * 0.7 + i) * 0.08;
    });
    if (st.charging) {
      st.charge = Math.min(1, st.charge + dt * 0.85);
      st.hero.scale.set(1 + st.charge * 0.18, 1 - st.charge * 0.22, 1 + st.charge * 0.18);
    }
    if (st.air) {
      st.vel.y -= 14 * dt;
      st.hero.position.addScaledVector(st.vel, dt);
      st.hero.rotation.x += 3 * dt;
      const next = st.pads[st.idx + 1];
      if (next && st.hero.position.y <= next.position.y + 0.32 && st.vel.y < 0 && Math.hypot(st.hero.position.x - next.position.x, st.hero.position.z - next.position.z) < 0.7) {
        st.air = false;
        st.idx += 1;
        st.jumps += 1;
        st.hero.position.set(next.position.x, next.position.y + 0.3, next.position.z);
        st.hero.rotation.x = 0;
        st.hero.scale.set(1.16, 0.82, 1.16);
        Juice.sfx("bounce");
        this.burst(st.hero.position, PAL.mint2, 12);
        this.score(1, "HOP!");
        this.stage.camera.position.z = st.hero.position.z + 5.4;
        this.stage.camera.lookAt(st.hero.position.x, 0.8, st.hero.position.z - 2);
        if (st.jumps >= st.goal) this.win("Lompat batu · " + st.jumps + " lompatan");
      } else if (st.hero.position.y < 0.05) {
        this.lose("Jatuh ke kolam");
      }
    } else {
      const pad = st.pads[st.idx];
      st.hero.position.x = pad.position.x;
      st.hero.position.z = pad.position.z;
      if (!st.charging) {
        st.hero.position.y = pad.position.y + 0.3 + Math.sin(t * 3) * 0.03;
        st.hero.scale.lerp(new this.THREE.Vector3(1, 1, 1), 0.15);
      }
    }
  }

  jumpLompat() {
    const st = this.state;
    if (!st.running || st.air) return;
    const next = st.pads[st.idx + 1];
    if (!next) return;
    const power = Math.max(0.35, st.charge || 0.7);
    const dx = next.position.x - st.hero.position.x;
    const dz = next.position.z - st.hero.position.z;
    st.vel.set(dx * (0.7 + power * 0.5), 4.2 + power * 2.4, dz * (0.7 + power * 0.5));
    st.air = true;
    st.charging = false;
    st.charge = 0;
    Juice.sfx("whoosh");
  }

  buildPlinko3d() {
    const THREE = this.THREE;
    const s = this.stage;
    s.camera.fov = 54;
    s.camera.position.set(0, 3.1, 7.1);
    s.camera.lookAt(0, 2.3, 0);
    s.camera.updateProjectionMatrix();
    const board = shadow(new THREE.Mesh(new THREE.BoxGeometry(4.2, 5.8, 0.18), mat(THREE, 0xd9c7a2, { roughness: 0.5 })));
    board.position.set(0, 2.7, -0.4);
    s.scene.add(board);
    this.state.pegs = [];
    for (let row = 0; row < 8; row++) {
      const cols = row + 4;
      for (let col = 0; col < cols; col++) {
        const peg = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.28, 10), phys(THREE, row % 2 ? PAL.sand : PAL.mint, { metalness: 0.55 })));
        peg.rotation.x = Math.PI / 2;
        peg.position.set((col - (cols - 1) / 2) * 0.42, 5.05 - row * 0.48, 0.02);
        s.root.add(peg);
        this.state.pegs.push(peg);
      }
    }
    this.state.slots = [];
    for (let i = 0; i < 5; i++) {
      const jackpot = i === 2;
      const slot = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.38, 0.46), mat(THREE, jackpot ? PAL.sand : [PAL.mint, PAL.slate][i % 2], { emissive: jackpot ? PAL.sand : PAL.mint, emissiveIntensity: jackpot ? 0.45 : 0.18 })));
      slot.position.set((i - 2) * 0.78, 0.42, 0.2);
      s.root.add(slot);
      this.state.slots.push(slot);
    }
    const coin = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 20), phys(THREE, 0xd4b46a, { metalness: 0.82 })));
    coin.rotation.x = Math.PI / 2;
    coin.position.set(0, 5.35, 0.22);
    s.root.add(coin);
    this.state.coin = coin;
    this.state.aimX = 0;
    this.state.dropping = false;
    this.state.vel = new THREE.Vector3();
    this.state.drops = 0;
  }

  tickPlinko3d(dt, t) {
    const st = this.state;
    if (!st.coin) return;
    st.pegs.forEach((p, i) => {
      p.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.06);
    });
    st.slots.forEach((s, i) => {
      s.position.y = 0.42 + Math.sin(t * 2.2 + i) * 0.03;
    });
    if (!st.dropping) {
      st.coin.position.set(st.aimX, 5.35 + Math.sin(t * 4) * 0.05, 0.22);
      st.coin.rotation.z += dt * 1.4;
    } else {
      st.vel.y -= 11 * dt;
      st.coin.position.addScaledVector(st.vel, dt);
      st.coin.rotation.z += 6 * dt;
      st.pegs.forEach((p) => {
        const dx = st.coin.position.x - p.position.x;
        const dy = st.coin.position.y - p.position.y;
        if (Math.hypot(dx, dy) < 0.26) {
          st.vel.x = dx * 6 + (Math.random() - 0.5) * 0.8;
          st.vel.y = Math.abs(st.vel.y) * 0.35 + 0.6;
          Juice.sfx("bounce");
          p.scale.setScalar(1.25);
        }
      });
      if (st.coin.position.y < 0.7) {
        st.dropping = false;
        st.drops += 1;
        let best = 0;
        let dist = 99;
        st.slots.forEach((s, i) => {
          const d = Math.abs(st.coin.position.x - s.position.x);
          if (d < dist) { dist = d; best = i; }
        });
        this.burst(st.slots[best].position, PAL.sand, 14);
        if (best === 2) {
          Juice.pop("JACKPOT!");
          this.win("Plinko 3D · jackpot");
        } else {
          Juice.pop("Slot " + (best + 1));
          this.score(1, "+1");
          if (st.drops >= 3) this.win("Plinko 3D · 3 koin");
        }
        st.coin.position.set(st.aimX, 5.35, 0.22);
        st.vel.set(0, 0, 0);
      }
    }
  }

  dropPlinko() {
    const st = this.state;
    if (!st.running || st.dropping) return;
    st.dropping = true;
    st.vel.set((Math.random() - 0.5) * 0.4, -0.4, 0);
    Juice.sfx("whoosh");
  }

  tick(dt, t) {
    if (this.mode === "lorong") this.tickLorong(dt, t);
    if (this.mode === "tebas") this.tickTebas(dt, t);
    if (this.mode === "basket") this.tickBasket(dt, t);
    if (this.mode === "bowling") this.tickBowling(dt, t);
    if (this.mode === "golf") this.tickGolf(dt, t);
    if (this.mode === "ketapel") this.tickKetapel(dt, t);
    if (this.mode === "biliar") this.tickBiliar(dt, t);
    if (this.mode === "lompat") this.tickLompat(dt, t);
    if (this.mode === "plinko3d") this.tickPlinko3d(dt, t);
  }

  pointer(kind, e) {
    const x = e.clientX;
    const y = e.clientY;
    if (kind === "down") {
      this.ptr.down = true;
      this.ptr.sx = this.ptr.x = x;
      this.ptr.sy = this.ptr.y = y;
      this.ptr.t = performance.now();
      this.ptr.path = [{ x, y }];
      if (this.mode === "lompat" && this.state.running && !this.state.air) {
        this.state.charging = true;
        this.state.charge = 0.12;
      }
      if (this.mode === "tebas") this.sliceAt(x, y);
      Juice.audio();
    } else if (kind === "move") {
      this.ptr.x = x;
      this.ptr.y = y;
      if (this.ptr.down) this.ptr.path.push({ x, y });
      if (this.ptr.path.length > 18) this.ptr.path.shift();
      const dx = (x - this.ptr.sx) / window.innerWidth;
      const dy = (y - this.ptr.sy) / window.innerHeight;
      if (this.mode === "tebas" && this.ptr.down) this.sliceAt(x, y);
      if (this.mode === "bowling") this.state.aim = Math.max(-0.9, Math.min(0.9, (x / window.innerWidth - 0.5) * 2.2));
      if (this.mode === "plinko3d") this.state.aimX = Math.max(-1.6, Math.min(1.6, (x / window.innerWidth - 0.5) * 3.4));
      if (this.mode === "biliar" && this.ptr.down) this.state.angle = Math.atan2(dy, dx || 0.001);
      if (this.mode === "golf" && this.ptr.down) {
        this.state.power = Math.min(1, Math.hypot(dx, dy) * 3.2);
        this.state.aim.set(-dx, 0, -dy).normalize();
        if (this.state.aim.lengthSq() < 0.01) this.state.aim.set(0, 0, -1);
      }
      if (this.mode === "ketapel" && this.ptr.down) {
        this.state.aim.set(-dx * 2, 0.35 + Math.max(0, dy), -1).normalize();
      }
      if (this.mode === "basket" && this.ptr.down) {
        const power = Math.min(1, Math.max(0, -dy) * 3);
        this.state.power = power;
        this.showArc(this.state.ball.position, new this.THREE.Vector3(dx * 3, 6 + power * 3, -8));
      }
    } else if (kind === "up") {
      const dx = x - this.ptr.sx;
      const dy = y - this.ptr.sy;
      const dt = performance.now() - this.ptr.t;
      this.ptr.down = false;
      this.ptr.path = [];
      this.drawSlash();
      if (this.mode === "lorong") {
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) this.actLorong(dx > 0 ? "right" : "left");
        else if (dy < -36) this.actLorong("jump");
      }
      if (this.mode === "basket") this.shootBasket(Math.min(1, Math.max(0.4, -dy / 220)), dx / 180);
      if (this.mode === "bowling" && (dy < -30 || dt < 240)) this.rollBowl(Math.min(1, Math.abs(dy) / 240 + 0.45));
      if (this.mode === "golf") this.puttGolf();
      if (this.mode === "ketapel") this.launchKetapel(Math.min(1, Math.hypot(dx, dy) / 220));
      if (this.mode === "biliar") this.shootBiliar(Math.min(1, Math.hypot(dx, dy) / 220));
      if (this.mode === "lompat") {
        this.state.charging = false;
        this.jumpLompat();
      }
      if (this.mode === "plinko3d") this.dropPlinko();
    }
  }

  key(e) {
    if (this.mode !== "lorong") return;
    if (e.key === "ArrowLeft") this.actLorong("left");
    if (e.key === "ArrowRight") this.actLorong("right");
    if (e.key === "ArrowUp" || e.key === " ") {
      e.preventDefault();
      this.actLorong("jump");
    }
  }

  act(name) {
    if (this.mode === "lorong" && (name === "left" || name === "right" || name === "jump")) this.actLorong(name);
    if (this.mode === "basket" && name === "shoot") this.shootBasket(0.8, 0);
    if (this.mode === "bowling" && name === "roll") this.rollBowl(0.9);
    if (this.mode === "golf" && name === "putt") this.puttGolf();
    if (this.mode === "ketapel" && name === "launch") this.launchKetapel(0.85);
    if (this.mode === "biliar" && name === "cue") this.shootBiliar(0.85);
    if (this.mode === "lompat" && name === "hop") {
      this.state.charge = 0.75;
      this.jumpLompat();
    }
    if (this.mode === "plinko3d" && name === "drop") this.dropPlinko();
    if (this.mode === "tebas" && name === "jump") Juice.pop("Swipe!");
    if (name === "aimL") {
      if (this.mode === "bowling") this.state.aim = Math.max(-0.9, this.state.aim - 0.18);
      if (this.mode === "plinko3d") this.state.aimX = Math.max(-1.6, this.state.aimX - 0.22);
      if (this.mode === "biliar") this.state.angle -= 0.12;
      if (this.mode === "golf") this.state.aim.applyAxisAngle(new this.THREE.Vector3(0, 1, 0), 0.12);
    }
    if (name === "aimR") {
      if (this.mode === "bowling") this.state.aim = Math.min(0.9, this.state.aim + 0.18);
      if (this.mode === "plinko3d") this.state.aimX = Math.min(1.6, this.state.aimX + 0.22);
      if (this.mode === "biliar") this.state.angle += 0.12;
      if (this.mode === "golf") this.state.aim.applyAxisAngle(new this.THREE.Vector3(0, 1, 0), -0.12);
    }
  }

  probe() {
    const st = this.state;
    const pts = [];
    const grab = (obj) => {
      if (!obj || !obj.position) return;
      pts.push(obj.position.x, obj.position.y, obj.position.z, obj.rotation.y || 0);
    };
    grab(st.player); grab(st.ball); grab(st.hero); grab(st.coin); grab(st.cue); grab(st.flag); grab(st.hoop);
    (st.items || []).slice(0, 4).forEach(grab);
    (st.flyers || []).slice(0, 4).forEach(grab);
    (st.pins || []).slice(0, 3).forEach(grab);
    (st.pads || []).slice(0, 3).forEach(grab);
    (st.pegs || []).slice(0, 3).forEach(grab);
    return { mode: this.mode, score: st.score || 0, running: !!st.running, pts };
  }
}
