import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Polyfill FileReader for GLTFExporter binary export in Node.js
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          this.result = buf;
          if (typeof this.onloadend === 'function') this.onloadend({ target: this });
          if (typeof this.onload === 'function') this.onload({ target: this });
        })
        .catch((err) => {
          if (typeof this.onerror === 'function') this.onerror(err);
        });
    }
    readAsDataURL(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          const b64 = Buffer.from(buf).toString('base64');
          this.result = `data:${blob.type || 'application/octet-stream'};base64,${b64}`;
          if (typeof this.onloadend === 'function') this.onloadend({ target: this });
          if (typeof this.onload === 'function') this.onload({ target: this });
        })
        .catch((err) => {
          if (typeof this.onerror === 'function') this.onerror(err);
        });
    }
  };
}

function buildPixarBoyModel() {
  const root = new THREE.Group();
  root.name = 'PixarBoyRoot';

  // Materials tuned to match the reference Pixar boy
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xf1b998,
    roughness: 0.58,
    metalness: 0.02,
  });
  const cheekMat = new THREE.MeshStandardMaterial({
    color: 0xe38a72,
    roughness: 0.65,
  });
  const freckleMat = new THREE.MeshStandardMaterial({
    color: 0xb96a4b,
    roughness: 0.7,
  });
  const hairDarkMat = new THREE.MeshStandardMaterial({
    color: 0x4f2c19,
    roughness: 0.62,
    metalness: 0.05,
  });
  const hairWarmMat = new THREE.MeshStandardMaterial({
    color: 0x6b3e24,
    roughness: 0.58,
    metalness: 0.05,
  });
  const hoodieMat = new THREE.MeshStandardMaterial({
    color: 0x355c6e,
    roughness: 0.78,
    metalness: 0.03,
  });
  const hoodieRibMat = new THREE.MeshStandardMaterial({
    color: 0x2c4d5d,
    roughness: 0.82,
  });
  const drawstringMat = new THREE.MeshStandardMaterial({
    color: 0xe2e4e8,
    roughness: 0.65,
  });
  const innerTeeMat = new THREE.MeshStandardMaterial({
    color: 0x7a828e,
    roughness: 0.8,
  });
  const jeansMat = new THREE.MeshStandardMaterial({
    color: 0x2c4e72,
    roughness: 0.78,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: 0x6886a5,
    roughness: 0.8,
  });
  const shoeRedMat = new THREE.MeshStandardMaterial({
    color: 0xaa3037,
    roughness: 0.68,
  });
  const shoeWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xf3f2ed,
    roughness: 0.48,
  });
  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xfafafa,
    roughness: 0.25,
  });
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x4b2814,
    roughness: 0.22,
  });
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x110b08,
    roughness: 0.15,
  });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const mouthInsideMat = new THREE.MeshStandardMaterial({
    color: 0x5c1d21,
    roughness: 0.7,
  });

  // Hips / Center of Gravity
  const hips = new THREE.Group();
  hips.name = 'Hips';
  hips.position.set(0, 0.94, 0);
  root.add(hips);

  // ==================== LEGS & RED CANVAS SNEAKERS ====================
  function buildLeg(side) {
    const legGroup = new THREE.Group();
    legGroup.name = side < 0 ? 'LegL' : 'LegR';
    legGroup.position.set(side * 0.145, 0, 0);

    // Thigh + Shin in denim
    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.112, 0.34, 10, 18),
      jeansMat
    );
    thigh.position.y = -0.22;
    legGroup.add(thigh);

    const shin = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.098, 0.34, 10, 18),
      jeansMat
    );
    shin.position.set(0, -0.56, 0.01);
    legGroup.add(shin);

    // Rolled denim cuff
    const cuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.112, 0.114, 0.075, 20),
      cuffMat
    );
    cuff.position.set(0, -0.75, 0.01);
    legGroup.add(cuff);

    // Ankle sock peek
    const ankle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.078, 0.082, 0.06, 16),
      skinMat
    );
    ankle.position.set(0, -0.8, 0.01);
    legGroup.add(ankle);

    // Red Canvas Sneaker
    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -0.86, 0.07);
    legGroup.add(shoeGroup);

    const sole = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.105, 0.2, 10, 18),
      shoeWhiteMat
    );
    sole.rotation.x = Math.PI / 2;
    sole.scale.set(1.02, 1.0, 0.46);
    sole.position.set(0, -0.045, 0.01);
    shoeGroup.add(sole);

    const upper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.096, 0.17, 10, 18),
      shoeRedMat
    );
    upper.rotation.x = Math.PI / 2;
    upper.scale.set(0.98, 0.96, 0.72);
    upper.position.set(0, 0.01, -0.01);
    shoeGroup.add(upper);

    // Heel collar
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.086, 0.094, 0.08, 16),
      shoeRedMat
    );
    collar.position.set(0, 0.04, -0.07);
    shoeGroup.add(collar);

    // White Rubber Toe Cap
    const toeCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
      shoeWhiteMat
    );
    toeCap.rotation.x = Math.PI * 0.48;
    toeCap.scale.set(1.0, 0.85, 0.65);
    toeCap.position.set(0, -0.01, 0.13);
    shoeGroup.add(toeCap);

    // White Laces
    for (let i = 0; i < 3; i++) {
      const lace = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.011, 0.075, 4, 8),
        shoeWhiteMat
      );
      lace.rotation.z = Math.PI / 2;
      lace.position.set(0, 0.068 - i * 0.014, 0.005 + i * 0.036);
      shoeGroup.add(lace);
    }

    return legGroup;
  }

  hips.add(buildLeg(-1), buildLeg(1));

  // ==================== TORSO & SLATE-TEAL HOODIE ====================
  const torsoGroup = new THREE.Group();
  torsoGroup.name = 'Torso';
  torsoGroup.position.set(0, 0.04, 0);
  hips.add(torsoGroup);

  // Organic LatheGeometry hoodie silhouette
  const torsoProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.255, 0.08),
    new THREE.Vector2(0.275, 0.24),
    new THREE.Vector2(0.285, 0.42),
    new THREE.Vector2(0.255, 0.56),
    new THREE.Vector2(0.14, 0.64),
    new THREE.Vector2(0.0, 0.64),
  ];
  const torsoMesh = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile, 32), hoodieMat);
  torsoMesh.scale.set(1.05, 1.0, 0.78);
  torsoGroup.add(torsoMesh);

  // Ribbed bottom waist hem
  const waistHem = new THREE.Mesh(
    new THREE.TorusGeometry(0.242, 0.036, 12, 32),
    hoodieRibMat
  );
  waistHem.rotation.x = Math.PI / 2;
  waistHem.scale.set(1.05, 0.79, 1);
  waistHem.position.y = 0.03;
  torsoGroup.add(waistHem);

  // Grey crew-neck tee peeking at collar
  const innerCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.115, 0.025, 10, 24),
    innerTeeMat
  );
  innerCollar.rotation.x = Math.PI / 2;
  innerCollar.position.set(0, 0.62, 0.015);
  torsoGroup.add(innerCollar);

  // Front Kangaroo Pocket
  const pocket = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.17, 0.08),
    hoodieRibMat
  );
  pocket.position.set(0, 0.17, 0.18);
  pocket.rotation.x = 0.08;
  torsoGroup.add(pocket);

  const pocketTrim = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.085, 0.2, 8, 14),
    hoodieMat
  );
  pocketTrim.rotation.z = Math.PI / 2;
  pocketTrim.scale.set(0.95, 1.0, 0.45);
  pocketTrim.position.set(0, 0.175, 0.2);
  torsoGroup.add(pocketTrim);

  // Hoodie Collar + Folded Back Hood (distinct back silhouette!)
  const collarRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.155, 0.052, 14, 28),
    hoodieMat
  );
  collarRing.rotation.x = Math.PI / 2 + 0.18;
  collarRing.position.set(0, 0.61, -0.02);
  torsoGroup.add(collarRing);

  const backHood = new THREE.Mesh(
    new THREE.SphereGeometry(0.21, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hoodieRibMat
  );
  backHood.rotation.x = -Math.PI * 0.58;
  backHood.scale.set(1.06, 0.85, 1.15);
  backHood.position.set(0, 0.53, -0.15);
  torsoGroup.add(backHood);

  // Two White Hoodie Drawstrings hanging in front
  function makeDrawstring(xTop, xBot, len) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xTop, 0.58, 0.15),
      new THREE.Vector3(xTop + (xBot - xTop) * 0.4, 0.46, 0.22),
      new THREE.Vector3(xBot, 0.58 - len, 0.23),
    ]);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.011, 8, false), drawstringMat);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), drawstringMat);
    knot.position.set(xBot, 0.58 - len, 0.23);
    const g = new THREE.Group();
    g.add(cord, knot);
    return g;
  }
  torsoGroup.add(makeDrawstring(-0.065, -0.075, 0.21));
  torsoGroup.add(makeDrawstring(0.065, 0.072, 0.23));

  // ==================== ARMS & HANDS ====================
  function buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.name = side < 0 ? 'ArmL' : 'ArmR';
    shoulder.position.set(side * 0.3, 0.54, 0);

    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 14), hoodieMat);
    shoulder.add(shoulderCap);

    const upperArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.088, 0.22, 10, 14),
      hoodieMat
    );
    upperArm.position.y = -0.16;
    shoulder.add(upperArm);

    const forearmPivot = new THREE.Group();
    forearmPivot.name = side < 0 ? 'ForearmL' : 'ForearmR';
    forearmPivot.position.set(0, -0.32, 0);
    shoulder.add(forearmPivot);

    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.082, 0.2, 10, 14),
      hoodieMat
    );
    forearm.position.y = -0.13;
    forearmPivot.add(forearm);

    const sleeveCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.068, 0.06, 16),
      hoodieRibMat
    );
    sleeveCuff.position.y = -0.27;
    forearmPivot.add(sleeveCuff);

    // Sculpted Hand with Fingers + Thumb
    const handGroup = new THREE.Group();
    handGroup.position.set(0, -0.34, 0);
    forearmPivot.add(handGroup);

    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), skinMat);
    palm.scale.set(0.95, 1.1, 0.65);
    handGroup.add(palm);

    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.045, 6, 8), skinMat);
    thumb.position.set(-side * 0.058, -0.01, 0.015);
    thumb.rotation.z = side * 0.7;
    handGroup.add(thumb);

    for (let f = 0; f < 4; f++) {
      const finger = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.014, 0.048 - Math.abs(f - 1.5) * 0.008, 6, 8),
        skinMat
      );
      finger.position.set((f - 1.5) * 0.026 * -side, -0.07, 0);
      handGroup.add(finger);
    }

    return shoulder;
  }

  const armL = buildArm(-1);
  armL.rotation.set(0.15, 0, -0.22); // Left hand relaxed near pocket
  const armR = buildArm(1);
  torsoGroup.add(armL, armR);

  // ==================== HEAD, PIXAR FACE & TOUSLED BROWN HAIR ====================
  const headGroup = new THREE.Group();
  headGroup.name = 'Head';
  headGroup.position.set(0, 0.72, 0);
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.16, 16), skinMat);
  neck.position.y = -0.02;
  headGroup.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.3, 0.02);
  headGroup.add(headPivot);

  // Soft Pixar-proportioned head
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), skinMat);
  cranium.scale.set(1.02, 1.04, 0.96);
  headPivot.add(cranium);

  // Ears
  const earL = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), skinMat);
  earL.scale.set(0.55, 1.05, 0.75);
  earL.position.set(-0.32, -0.02, -0.01);
  const earR = earL.clone();
  earR.position.x = 0.32;
  headPivot.add(earL, earR);

  // Cute Nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 14), skinMat);
  nose.scale.set(1.05, 0.85, 1.15);
  nose.position.set(0, -0.045, 0.31);
  headPivot.add(nose);

  // Warm Cheeks + Freckles
  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 12), cheekMat);
  cheekL.scale.set(1.2, 0.75, 0.35);
  cheekL.position.set(-0.16, -0.075, 0.25);
  const cheekR = cheekL.clone();
  cheekR.position.x = 0.16;
  headPivot.add(cheekL, cheekR);

  const freckleCoords = [
    [-0.14, -0.055, 0.278],
    [-0.17, -0.07, 0.268],
    [-0.12, -0.068, 0.285],
    [0.14, -0.055, 0.278],
    [0.17, -0.07, 0.268],
    [0.12, -0.068, 0.285],
    [-0.02, -0.025, 0.325],
    [0.025, -0.03, 0.324],
  ];
  freckleCoords.forEach(([fx, fy, fz]) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), freckleMat);
    dot.position.set(fx, fy, fz);
    headPivot.add(dot);
  });

  // Big Warm Brown Pixar Eyes
  function buildEye(x) {
    const g = new THREE.Group();
    g.position.set(x, 0.03, 0.265);
    g.rotation.y = x < 0 ? -0.14 : 0.14;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.072, 18, 18), scleraMat);
    sclera.scale.set(1.0, 1.08, 0.55);
    g.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 16), irisMat);
    iris.scale.set(1.0, 1.06, 0.55);
    iris.position.set(0, 0, 0.022);
    g.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 14), pupilMat);
    pupil.scale.set(1, 1, 0.55);
    pupil.position.set(0, 0, 0.038);
    g.add(pupil);

    const shineBig = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), catchlightMat);
    shineBig.position.set(0.016, 0.018, 0.048);
    const shineSmall = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), catchlightMat);
    shineSmall.position.set(-0.014, -0.014, 0.048);
    g.add(shineBig, shineSmall);

    return g;
  }
  headPivot.add(buildEye(-0.115), buildEye(0.115));

  // Expressive Brown Eyebrows
  function buildBrow(x, tilt) {
    const brow = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.016, 0.085, 6, 10),
      hairDarkMat
    );
    brow.rotation.z = Math.PI / 2 + tilt;
    brow.position.set(x, 0.13, 0.282);
    return brow;
  }
  headPivot.add(buildBrow(-0.115, 0.12), buildBrow(0.115, -0.12));

  // Cheerful Smile with White Upper Teeth
  const smileBack = new THREE.Mesh(
    new THREE.TorusGeometry(0.085, 0.022, 8, 20, Math.PI * 0.88),
    mouthInsideMat
  );
  smileBack.rotation.z = Math.PI + 0.18;
  smileBack.position.set(0, -0.125, 0.278);
  headPivot.add(smileBack);

  const teeth = new THREE.Mesh(
    new THREE.TorusGeometry(0.075, 0.013, 8, 16, Math.PI * 0.72),
    scleraMat
  );
  teeth.rotation.z = Math.PI + 0.45;
  teeth.position.set(0, -0.118, 0.285);
  headPivot.add(teeth);

  // Messy Tousled Chestnut-Brown Hair (crown + bangs + sides + back nape)
  const hairBase = new THREE.Mesh(
    new THREE.SphereGeometry(0.335, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairDarkMat
  );
  hairBase.rotation.x = -0.52;
  hairBase.position.set(0, 0.03, -0.02);
  headPivot.add(hairBase);

  const hairTufts = [
    // Top tousled spikes
    [0.0, 0.34, 0.04, 0.11, 0.22, 0.3, 0, -0.2, true],
    [-0.12, 0.32, 0.05, 0.1, 0.2, 0.25, 0.45, -0.2, false],
    [0.12, 0.32, 0.05, 0.1, 0.2, 0.25, -0.45, -0.2, true],
    [-0.05, 0.36, -0.06, 0.11, 0.22, -0.35, 0.2, 0.1, false],
    [0.08, 0.35, -0.07, 0.11, 0.21, -0.4, -0.25, 0.1, true],
    // Forehead bangs sweeping across brow
    [-0.09, 0.23, 0.24, 0.075, 0.17, 1.05, 0.35, -0.25, true],
    [0.02, 0.24, 0.25, 0.078, 0.18, 1.1, 0.1, -0.3, false],
    [0.13, 0.22, 0.22, 0.072, 0.17, 1.05, -0.4, -0.2, true],
    [-0.21, 0.19, 0.16, 0.07, 0.16, 0.85, 0.85, 0.2, false],
    [0.21, 0.19, 0.16, 0.07, 0.16, 0.85, -0.85, -0.2, true],
    // Sideburns / messy side locks
    [-0.31, 0.09, 0.05, 0.068, 0.16, 0.2, 0.9, 0.15, true],
    [0.31, 0.09, 0.05, 0.068, 0.16, 0.2, -0.9, -0.15, false],
    [-0.29, 0.14, -0.09, 0.078, 0.18, -0.3, 0.8, 0.2, false],
    [0.29, 0.14, -0.09, 0.078, 0.18, -0.3, -0.8, -0.2, true],
    // Back layered hair (crucial when he turns his back!)
    [0.0, 0.2, -0.27, 0.12, 0.22, -0.85, 0, 0, true],
    [-0.14, 0.17, -0.25, 0.1, 0.2, -0.8, 0.45, 0, false],
    [0.14, 0.17, -0.25, 0.1, 0.2, -0.8, -0.45, 0, true],
    [-0.1, 0.01, -0.31, 0.09, 0.18, -1.25, 0.35, 0, true],
    [0.1, 0.01, -0.31, 0.09, 0.18, -1.25, -0.35, 0, false],
    [0.0, -0.08, -0.29, 0.09, 0.16, -1.45, 0, 0, true],
  ];

  hairTufts.forEach(([x, y, z, r, h, rx, rz, ry, warm]) => {
    const tuft = new THREE.Mesh(
      new THREE.CapsuleGeometry(r * 0.72, h * 0.55, 8, 12),
      warm ? hairWarmMat : hairDarkMat
    );
    tuft.position.set(x, y, z);
    tuft.rotation.set(rx, ry, rz);
    headPivot.add(tuft);
  });

  // ==================== BAKED KEYFRAME ANIMATION CLIPS ====================
  function makeQuatTrack(nodeName, times, eulers) {
    const values = [];
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    eulers.forEach(([x, y, z]) => {
      e.set(x, y, z);
      q.setFromEuler(e);
      values.push(q.x, q.y, q.z, q.w);
    });
    return new THREE.QuaternionKeyframeTrack(`${nodeName}.quaternion`, times, values);
  }

  // 1. Wave Clip (Facing camera, waving right hand warmly)
  const waveTimes = [0, 0.35, 0.7, 1.05, 1.4, 1.75, 2.0];
  const waveClip = new THREE.AnimationClip('Wave', 2.0, [
    makeQuatTrack('ArmR', waveTimes, [
      [0.15, 0, 2.55],
      [0.15, 0, 2.8],
      [0.15, 0, 2.45],
      [0.15, 0, 2.8],
      [0.15, 0, 2.45],
      [0.15, 0, 2.7],
      [0.15, 0, 2.55],
    ]),
    makeQuatTrack('ForearmR', waveTimes, [
      [0, 0, 0.25],
      [0, 0, 0.55],
      [0, 0, -0.05],
      [0, 0, 0.55],
      [0, 0, -0.05],
      [0, 0, 0.4],
      [0, 0, 0.25],
    ]),
    makeQuatTrack('Head', [0, 1.0, 2.0], [
      [0, 0, 0.04],
      [0.03, 0.06, -0.04],
      [0, 0, 0.04],
    ]),
    makeQuatTrack('LegL', [0, 2.0], [[0, 0, 0], [0, 0, 0]]),
    makeQuatTrack('LegR', [0, 2.0], [[0, 0, 0], [0, 0, 0]]),
    new THREE.VectorKeyframeTrack('Hips.position', [0, 1.0, 2.0], [0, 0.94, 0, 0, 0.96, 0, 0, 0.94, 0]),
  ]);

  // 2. Walk & Follow Beckon Clip (When turning his back & inviting visitor to follow)
  const walkTimes = [0, 0.3, 0.6, 0.9, 1.2];
  const walkClip = new THREE.AnimationClip('Walk', 1.2, [
    makeQuatTrack('LegL', walkTimes, [
      [0.36, 0, 0],
      [0, 0, 0],
      [-0.36, 0, 0],
      [0, 0, 0],
      [0.36, 0, 0],
    ]),
    makeQuatTrack('LegR', walkTimes, [
      [-0.36, 0, 0],
      [0, 0, 0],
      [0.36, 0, 0],
      [0, 0, 0],
      [-0.36, 0, 0],
    ]),
    makeQuatTrack('ArmL', walkTimes, [
      [-0.28, 0, -0.22],
      [0.05, 0, -0.22],
      [0.28, 0, -0.22],
      [0.05, 0, -0.22],
      [-0.28, 0, -0.22],
    ]),
    // Right arm waves/beckons over shoulder while walking!
    makeQuatTrack('ArmR', walkTimes, [
      [0.45, 0, 2.35],
      [0.5, 0, 2.6],
      [0.45, 0, 2.3],
      [0.5, 0, 2.6],
      [0.45, 0, 2.35],
    ]),
    makeQuatTrack('ForearmR', walkTimes, [
      [0, 0, 0.35],
      [0, 0, 0.65],
      [0, 0, 0.25],
      [0, 0, 0.65],
      [0, 0, 0.35],
    ]),
    // Head glancing slightly back toward viewer
    makeQuatTrack('Head', [0, 0.6, 1.2], [
      [0.04, -0.45, 0.03],
      [0.02, -0.35, -0.02],
      [0.04, -0.45, 0.03],
    ]),
    new THREE.VectorKeyframeTrack('Hips.position', walkTimes, [
      0, 0.94, 0,
      0, 0.98, 0,
      0, 0.94, 0,
      0, 0.98, 0,
      0, 0.94, 0,
    ]),
  ]);

  // 3. Idle Clip
  const idleClip = new THREE.AnimationClip('Idle', 2.4, [
    makeQuatTrack('ArmR', [0, 1.2, 2.4], [
      [0.12, 0, 0.24],
      [0.15, 0, 0.28],
      [0.12, 0, 0.24],
    ]),
    makeQuatTrack('Head', [0, 1.2, 2.4], [
      [0, 0, 0],
      [0.03, 0.06, 0],
      [0, 0, 0],
    ]),
    new THREE.VectorKeyframeTrack('Hips.position', [0, 1.2, 2.4], [0, 0.94, 0, 0, 0.96, 0, 0, 0.94, 0]),
  ]);

  return { root, animations: [waveClip, walkClip, idleClip] };
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '../public/models/mascot.glb');

const { root, animations } = buildPixarBoyModel();
const exporter = new GLTFExporter();

exporter.parse(
  root,
  (result) => {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, Buffer.from(result));
    console.log(`Generated 3D mascot GLB at ${outPath} (${fs.statSync(outPath).size} bytes)`);
  },
  (err) => {
    console.error('GLTFExporter failed:', err);
    process.exit(1);
  },
  { binary: true, animations }
);
