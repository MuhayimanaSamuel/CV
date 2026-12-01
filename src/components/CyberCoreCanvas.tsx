import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type CameraPreset = 'overview' | 'core' | 'orbital';

interface CyberCoreCanvasProps {
  theme: 'dark' | 'light';
  interactiveMode: boolean;
  explodeAmount: number;
  cameraPreset: CameraPreset;
  presetTrigger: number;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _euler = new THREE.Euler();
const _scale = new THREE.Vector3(1, 1, 1);

const PRESET_VIEWS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [0.4, 1.35, 6.2], target: [0, 0, 0] },
  core: { pos: [0, 0.25, 3.6], target: [0, 0.1, 0] },
  orbital: { pos: [4.2, 3.3, 4.4], target: [0, 0, 0] },
};

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function CyberCoreCanvas({
  theme,
  interactiveMode,
  explodeAmount,
  cameraPreset,
  presetTrigger,
}: CyberCoreCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const stateRef = useRef({
    theme,
    interactiveMode,
    explodeAmount,
    cameraPreset,
    presetTrigger,
    transitionActive: false,
    pointerX: 0,
    pointerY: 0,
    scrollFactor: 0,
  });

  useEffect(() => {
    stateRef.current.theme = theme;
    stateRef.current.interactiveMode = interactiveMode;
    stateRef.current.explodeAmount = explodeAmount;
  }, [theme, interactiveMode, explodeAmount]);

  useEffect(() => {
    stateRef.current.cameraPreset = cameraPreset;
    stateRef.current.presetTrigger = presetTrigger;
    stateRef.current.transitionActive = true;
  }, [cameraPreset, presetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const darkBg = new THREE.Color('#060709');
    const lightBg = new THREE.Color('#f4f4f5');
    scene.background = stateRef.current.theme === 'dark' ? darkBg.clone() : lightBg.clone();
    scene.fog = new THREE.FogExp2(
      stateRef.current.theme === 'dark' ? 0x060709 : 0xf4f4f5,
      0.048,
    );

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const initialPreset = PRESET_VIEWS[stateRef.current.cameraPreset];
    camera.position.set(...initialPreset.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.enabled = stateRef.current.interactiveMode;
    controls.target.set(...initialPreset.target);
    controls.update();

    const onControlStart = () => {
      stateRef.current.transitionActive = false;
    };
    controls.addEventListener('start', onControlStart);

    // Three-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x18181b, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 1.85);
    keyLight.position.set(5, 7, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 25;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.45);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    // Materials library (varied roughness >= 0.25 & metalness)
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.34,
    });

    const cobaltMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.6,
      roughness: 0.26,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
    });

    const matteSlateMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.2,
      roughness: 0.72,
    });

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });

    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.4,
      roughness: 0.25,
      emissive: 0x2563eb,
      emissiveIntensity: 0.7,
    });

    // Composite 7-part Procedural 3D Security Totem Group
    const totemGroup = new THREE.Group();
    scene.add(totemGroup);

    // Part 1: Faceted Cryptographic Core
    const coreGeo = new THREE.IcosahedronGeometry(0.82, 1);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    totemGroup.add(coreMesh);

    const coreCageGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreCageMesh = new THREE.Mesh(coreCageGeo, wireframeMat);
    totemGroup.add(coreCageMesh);

    // Part 2: Primary Chamfered Shield Ring (ExtrudeGeometry with bevel)
    const shieldShape = new THREE.Shape();
    const outerR = 1.68;
    const innerR = 1.44;
    shieldShape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
    const holePath = new THREE.Path();
    holePath.absarc(0, 0, innerR, 0, Math.PI * 2, true);
    shieldShape.holes.push(holePath);

    const shieldRingGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      curveSegments: 48,
    });
    shieldRingGeo.center();
    const shieldRingMesh = new THREE.Mesh(shieldRingGeo, titaniumMat);
    shieldRingMesh.rotation.x = Math.PI * 0.38;
    shieldRingMesh.castShadow = !isSoftwareGl;
    totemGroup.add(shieldRingMesh);

    // Part 3: Inner Cobalt Gyroscope Ring
    const innerGyroGeo = new THREE.TorusGeometry(1.22, 0.045, 20, 72);
    const innerGyroMesh = new THREE.Mesh(innerGyroGeo, cobaltMat);
    innerGyroMesh.rotation.y = Math.PI * 0.25;
    totemGroup.add(innerGyroMesh);

    // Part 4: Precision Stepped Axis Spindle (LatheGeometry)
    const spindlePoints = [
      new THREE.Vector2(0.0, -1.55),
      new THREE.Vector2(0.18, -1.55),
      new THREE.Vector2(0.18, -1.35),
      new THREE.Vector2(0.08, -1.2),
      new THREE.Vector2(0.08, 1.2),
      new THREE.Vector2(0.18, 1.35),
      new THREE.Vector2(0.18, 1.55),
      new THREE.Vector2(0.0, 1.55),
    ];
    const spindleGeo = new THREE.LatheGeometry(spindlePoints, 24);
    const spindleMesh = new THREE.Mesh(spindleGeo, matteSlateMat);
    totemGroup.add(spindleMesh);

    // Part 5: 4 Orbiting Bastion Satellites
    const satellitesGroup = new THREE.Group();
    const satGeo = new THREE.OctahedronGeometry(0.16, 0);
    const satCollarGeo = new THREE.TorusGeometry(0.22, 0.02, 12, 24);
    const satelliteNodes: THREE.Group[] = [];
    for (let i = 0; i < 4; i++) {
      const satUnit = new THREE.Group();
      const angle = (i * Math.PI) / 2;
      satUnit.position.set(Math.cos(angle) * 2.05, 0, Math.sin(angle) * 2.05);
      const satBody = new THREE.Mesh(satGeo, cobaltMat);
      const satCollar = new THREE.Mesh(satCollarGeo, titaniumMat);
      satCollar.rotation.x = Math.PI / 2;
      satUnit.add(satBody, satCollar);
      satellitesGroup.add(satUnit);
      satelliteNodes.push(satUnit);
    }
    totemGroup.add(satellitesGroup);

    // Part 6: Grounded Architectural Base Ring & Soft Contact Shadow
    const baseGroup = new THREE.Group();
    baseGroup.position.y = -2.05;
    const baseRingGeo = new THREE.RingGeometry(1.7, 2.35, 64);
    const baseRingMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.7,
      roughness: 0.45,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const baseRingMesh = new THREE.Mesh(baseRingGeo, baseRingMat);
    baseRingMesh.rotation.x = -Math.PI / 2;
    baseRingMesh.receiveShadow = !isSoftwareGl;
    baseGroup.add(baseRingMesh);

    const floorGrid = new THREE.PolarGridHelper(3.8, 12, 6, 48, 0x3b82f6, 0x1e293b);
    floorGrid.position.y = -0.02;
    (floorGrid.material as THREE.Material).transparent = true;
    (floorGrid.material as THREE.Material).opacity = 0.24;
    baseGroup.add(floorGrid);
    scene.add(baseGroup);

    // Part 7: InstancedMesh Spatial Network Lattice (48 nodes)
    const nodeCount = 48;
    const nodeGeo = new THREE.BoxGeometry(0.06, 0.06, 0.06);
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeBasePositions: { radius: number; theta: number; y: number; speed: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const goldenAngle = i * 2.3999632;
      const radius = 2.4 + (i % 5) * 0.34;
      const y = ((i / nodeCount) - 0.5) * 3.1;
      const speed = 0.12 + (i % 4) * 0.04;
      nodeBasePositions.push({ radius, theta: goldenAngle, y, speed });

      _vec3A.set(Math.cos(goldenAngle) * radius, y, Math.sin(goldenAngle) * radius);
      _euler.set(goldenAngle * 0.5, goldenAngle, 0);
      _quat.setFromEuler(_euler);
      const s = 0.8 + (i % 3) * 0.22;
      _scale.set(s, s, s);
      _mat4.compose(_vec3A, _quat, _scale);
      nodeInstanced.setMatrixAt(i, _mat4);
    }
    nodeInstanced.instanceMatrix.needsUpdate = true;
    nodeInstanced.computeBoundingSphere();
    nodeInstanced.frustumCulled = false;
    scene.add(nodeInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      stateRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      stateRef.current.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      stateRef.current.scrollFactor = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };

    const handleContextRestored = () => {
      setContextLost(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    let currentExplode = stateRef.current.explodeAmount;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;

      controls.enabled = st.interactiveMode;

      // Smooth theme background & fog color adaptation
      const targetBg = st.theme === 'dark' ? darkBg : lightBg;
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(targetBg, 1 - Math.exp(-8 * delta));
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(targetBg, 1 - Math.exp(-8 * delta));
      }
      matteSlateMat.color.setHex(st.theme === 'dark' ? 0x1e293b : 0x64748b);

      // Smooth exploded layers damping
      currentExplode = THREE.MathUtils.damp(currentExplode, st.explodeAmount, 7, delta);
      coreCageMesh.scale.setScalar(1 + currentExplode * 0.45);
      shieldRingMesh.position.y = currentExplode * 0.72;
      innerGyroMesh.position.y = -currentExplode * 0.68;
      spindleMesh.scale.y = 1 + currentExplode * 0.42;

      for (let i = 0; i < satelliteNodes.length; i++) {
        const angle = (i * Math.PI) / 2;
        const radialOffset = 2.05 + currentExplode * 0.9;
        satelliteNodes[i].position.set(
          Math.cos(angle) * radialOffset,
          Math.sin(elapsed * 1.1 + i) * 0.12 * (prefersReducedMotion ? 0 : 1),
          Math.sin(angle) * radialOffset,
        );
      }

      // Continuous motion (paused when reduced motion requested)
      if (!prefersReducedMotion) {
        coreMesh.rotation.y += delta * 0.28;
        coreCageMesh.rotation.y -= delta * 0.18;
        shieldRingMesh.rotation.z += delta * 0.22;
        innerGyroMesh.rotation.x += delta * 0.34;
        innerGyroMesh.rotation.z -= delta * 0.15;
        satellitesGroup.rotation.y += delta * 0.2;

        // Subtle pointer & scroll parallax on totem when not orbiting manually
        if (!st.interactiveMode) {
          const targetRotX = st.pointerY * 0.18;
          const targetRotY = st.pointerX * 0.28 + st.scrollFactor * Math.PI * 1.15;
          const targetPosY = Math.sin(st.scrollFactor * Math.PI) * 0.35;
          totemGroup.rotation.x = THREE.MathUtils.damp(totemGroup.rotation.x, targetRotX, 4, delta);
          totemGroup.rotation.y = THREE.MathUtils.damp(totemGroup.rotation.y, targetRotY, 4, delta);
          totemGroup.position.y = THREE.MathUtils.damp(totemGroup.position.y, targetPosY, 4, delta);
        }

        // Update orbital instanced nodes
        for (let i = 0; i < nodeCount; i++) {
          const n = nodeBasePositions[i];
          const a = n.theta + elapsed * n.speed;
          const expand = n.radius + currentExplode * 0.65;
          _vec3A.set(Math.cos(a) * expand, n.y + Math.sin(elapsed + i) * 0.08, Math.sin(a) * expand);
          _euler.set(a * 0.5, a, 0);
          _quat.setFromEuler(_euler);
          const s = 0.8 + (i % 3) * 0.22;
          _scale.set(s, s, s);
          _mat4.compose(_vec3A, _quat, _scale);
          nodeInstanced.setMatrixAt(i, _mat4);
        }
        nodeInstanced.instanceMatrix.needsUpdate = true;
      }

      // Smooth camera preset interpolation
      if (st.transitionActive) {
        const preset = PRESET_VIEWS[st.cameraPreset];
        _vec3A.set(...preset.pos);
        _vec3B.set(...preset.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _vec3A.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _vec3A.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _vec3A.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _vec3B.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _vec3B.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _vec3B.z, 5.5, delta);

        if (camera.position.distanceTo(_vec3A) < 0.02) {
          st.transitionActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreCageGeo.dispose();
      shieldRingGeo.dispose();
      innerGyroGeo.dispose();
      spindleGeo.dispose();
      satGeo.dispose();
      satCollarGeo.dispose();
      baseRingGeo.dispose();
      nodeGeo.dispose();

      obsidianMat.dispose();
      titaniumMat.dispose();
      cobaltMat.dispose();
      matteSlateMat.dispose();
      wireframeMat.dispose();
      nodeMat.dispose();
      baseRingMat.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-br from-zinc-950 via-[#070a12] to-blue-950/30 dark:opacity-100 opacity-15"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D cybersecurity geometry viewport"
      className={`fixed inset-0 z-0 ${
        interactiveMode ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      }`}
    />
  );
}
