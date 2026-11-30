import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { DEPARTMENTS, DepartmentId } from '../data/pitchContent';
import {
  buildCentralCore,
  buildDepartmentStation,
  DepartmentStationRig,
} from '../three/aiHubModels';
import { createProceduralTextures } from '../three/proceduralTextures';

interface HeroScene3DProps {
  activeDepartment: DepartmentId | null;
  onSelectDepartment: (id: DepartmentId | null) => void;
}

const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _packetPos = new THREE.Vector3();
const _packetDummy = new THREE.Object3D();
const _packetColor = new THREE.Color();

const OVERVIEW_POS = new THREE.Vector3(0, 5.4, 9.6);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0.7, 0);
const ORBIT_RADIUS = 3.95;

export const HeroScene3D: React.FC<HeroScene3DProps> = ({
  activeDepartment,
  onSelectDepartment,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeDeptRef = useRef<DepartmentId | null>(activeDepartment);
  const onSelectRef = useRef(onSelectDepartment);

  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [hoveredDept, setHoveredDept] = useState<DepartmentId | null>(null);

  const resetCameraTriggerRef = useRef<(() => void) | null>(null);
  const focusDepartmentTriggerRef = useRef<
    ((id: DepartmentId | null) => void) | null
  >(null);

  useEffect(() => {
    activeDeptRef.current = activeDepartment;
    focusDepartmentTriggerRef.current?.(activeDepartment);
  }, [activeDepartment]);

  useEffect(() => {
    onSelectRef.current = onSelectDepartment;
  }, [onSelectDepartment]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener(
      'webglcontextlost',
      handleContextLost,
    );
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030407);
    scene.fog = new THREE.FogExp2(0x030407, 0.032);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.copy(OVERVIEW_POS);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Dark Studio 3-Point Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.1);
    keyLight.position.set(6, 11, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 28;
      const d = 6.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
    rimLight.position.set(-7, 5, -7);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(OVERVIEW_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 15.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.update();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAniso);

    const floorMesh = new THREE.Mesh(
      new THREE.CircleGeometry(11, 64),
      new THREE.MeshStandardMaterial({
        map: textures.floorGridTexture,
        roughness: 0.92,
        metalness: 0.04,
      }),
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.01;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const hubGroup = new THREE.Group();
    scene.add(hubGroup);

    const centralCore = buildCentralCore(textures, isSoftwareGl);
    hubGroup.add(centralCore.group);

    const stations: DepartmentStationRig[] = DEPARTMENTS.map((dept, i) => {
      const station = buildDepartmentStation(
        dept,
        i,
        DEPARTMENTS.length,
        ORBIT_RADIUS,
        textures,
        isSoftwareGl,
      );
      hubGroup.add(station.group);
      hubGroup.add(station.conduitMesh);
      return station;
    });

    const packetsPerConduit = 3;
    const packetCount = stations.length * packetsPerConduit;
    const packetGeo = new THREE.SphereGeometry(0.052, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const packetInstanced = new THREE.InstancedMesh(
      packetGeo,
      packetMat,
      packetCount,
    );
    packetInstanced.frustumCulled = false;

    for (let s = 0; s < stations.length; s++) {
      _packetColor.setHex(DEPARTMENTS[s].accentColorNum);
      for (let p = 0; p < packetsPerConduit; p++) {
        packetInstanced.setColorAt(s * packetsPerConduit + p, _packetColor);
      }
    }
    if (packetInstanced.instanceColor) {
      packetInstanced.instanceColor.needsUpdate = true;
    }
    hubGroup.add(packetInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let isTransitioning = false;
    _camGoalPos.copy(OVERVIEW_POS);
    _camGoalTarget.copy(OVERVIEW_TARGET);

    const computeDepartmentCameraGoal = (id: DepartmentId | null) => {
      if (!id) {
        _camGoalPos.copy(OVERVIEW_POS);
        _camGoalTarget.copy(OVERVIEW_TARGET);
        isTransitioning = true;
        return;
      }
      const station = stations.find((s) => s.id === id);
      if (!station) return;

      const worldPos = station.basePosition
        .clone()
        .applyAxisAngle(THREE.Object3D.DEFAULT_UP, hubGroup.rotation.y);
      const radialDir = worldPos.clone().setY(0).normalize();
      _camGoalTarget.set(worldPos.x * 0.72, 0.72, worldPos.z * 0.72);
      _camGoalPos
        .copy(worldPos)
        .addScaledVector(radialDir, 3.6)
        .add(new THREE.Vector3(0, 2.35, 0));
      isTransitioning = true;
    };

    focusDepartmentTriggerRef.current = computeDepartmentCameraGoal;
    resetCameraTriggerRef.current = () => {
      onSelectRef.current(null);
      computeDepartmentCameraGoal(null);
    };

    const handleControlsStart = () => {
      isTransitioning = false;
    };
    controls.addEventListener('start', handleControlsStart);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    const hitProxies = stations.map((s) => s.hitProxy);

    let currentHover: DepartmentId | null = null;
    let lastHoverCheck = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointerFromEvent = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;

      updatePointerFromEvent(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      const hitId =
        hits.length > 0
          ? (hits[0].object.userData.departmentId as DepartmentId)
          : null;

      if (hitId !== currentHover) {
        currentHover = hitId;
        setHoveredDept(hitId);
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      if (!currentHover) {
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) < 6) {
        updatePointerFromEvent(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitProxies, false);
        if (hits.length > 0) {
          const id = hits[0].object.userData.departmentId as DepartmentId;
          onSelectRef.current(id);
        }
      }
      renderer.domElement.style.cursor = currentHover ? 'pointer' : 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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
      const selectedId = activeDeptRef.current;

      if (!prefersReducedMotion) {
        centralCore.outerRing.rotation.z += delta * 0.32;
        centralCore.outerRing.rotation.y += delta * 0.16;
        centralCore.innerRing.rotation.x -= delta * 0.42;
        centralCore.prismCore.rotation.y += delta * 0.22;
        centralCore.innerKernel.rotation.y -= delta * 0.55;

        if (!selectedId && !isSoftwareGl) {
          hubGroup.rotation.y += delta * 0.065;
        }
      }

      stations.forEach((station, sIdx) => {
        const isSelected = station.id === selectedId;
        const isHovered = station.id === currentHover;

        const targetScale = isSelected ? 1.16 : isHovered ? 1.08 : 1.0;
        const targetY = isSelected ? 0.32 : isHovered ? 0.26 : 0.2;
        const targetEmissive = isSelected ? 0.75 : isHovered ? 0.45 : 0.18;
        const targetConduitEmissive = isSelected ? 0.55 : 0.08;

        const dampFactor = 1 - Math.exp(-8 * delta);
        const curScale = station.sculptureGroup.scale.x;
        station.sculptureGroup.scale.setScalar(
          THREE.MathUtils.lerp(curScale, targetScale, dampFactor),
        );
        station.sculptureGroup.position.y = THREE.MathUtils.lerp(
          station.sculptureGroup.position.y,
          targetY,
          dampFactor,
        );
        station.accentMaterial.emissiveIntensity = THREE.MathUtils.lerp(
          station.accentMaterial.emissiveIntensity,
          targetEmissive,
          dampFactor,
        );
        station.conduitMaterial.emissiveIntensity = THREE.MathUtils.lerp(
          station.conduitMaterial.emissiveIntensity,
          targetConduitEmissive,
          dampFactor,
        );

        if (!prefersReducedMotion) {
          station.sculptureGroup.rotation.y +=
            delta * (isSelected ? 0.75 : 0.2);
        }

        for (let p = 0; p < packetsPerConduit; p++) {
          const speed = isSelected ? 0.5 : 0.22;
          const t = prefersReducedMotion
            ? (p + 0.5) / packetsPerConduit
            : (elapsed * speed + p / packetsPerConduit + sIdx * 0.14) % 1;
          station.curve.getPointAt(t, _packetPos);
          _packetDummy.position.copy(_packetPos);
          _packetDummy.scale.setScalar(isSelected ? 1.4 : 0.9);
          _packetDummy.updateMatrix();
          packetInstanced.setMatrixAt(
            sIdx * packetsPerConduit + p,
            _packetDummy.matrix,
          );
        }
      });
      packetInstanced.instanceMatrix.needsUpdate = true;

      if (isTransitioning) {
        const camDamp = 1 - Math.exp(-5.5 * delta);
        camera.position.lerp(_camGoalPos, camDamp);
        controls.target.lerp(_camGoalTarget, camDamp);

        if (
          camera.position.distanceTo(_camGoalPos) < 0.04 &&
          controls.target.distanceTo(_camGoalTarget) < 0.04
        ) {
          camera.position.copy(_camGoalPos);
          controls.target.copy(_camGoalTarget);
          isTransitioning = false;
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
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlsStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost,
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      );

      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else if (mesh.material) {
            mesh.material.dispose();
          }
        }
      });

      textures.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const hoveredItem = hoveredDept
    ? DEPARTMENTS.find((d) => d.id === hoveredDept)
    : null;

  return (
    <div className="relative w-full h-[340px] lg:h-[410px] bg-[#030407] overflow-hidden rounded-xl border border-zinc-800">
      {!webglUnavailable ? (
        <div
          ref={mountRef}
          className="w-full h-full"
          aria-label="Interactive 3D map of seven business functions"
        />
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center bg-[#030407]">
          <p className="text-base font-semibold text-cyan-300">
            Function Workflow Explorer
          </p>
          <p className="mt-2 max-w-md text-sm text-zinc-300">
            Choose any function below to see the bottlenecks teams face and
            how practical AI training fixes them.
          </p>
        </div>
      )}

      {/* Top instruction bar */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-4">
        <div className="bg-zinc-950/95 border border-zinc-800 px-3 py-1.5 rounded-md text-xs text-zinc-300">
          {hoveredItem ? (
            <span>
              <strong
                className="font-semibold"
                style={{ color: hoveredItem.accentHex }}
              >
                {hoveredItem.name}
              </strong>{' '}
              · Click to see bottleneck &amp; fix
            </span>
          ) : (
            <span>Click any 3D station or drag to rotate</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setControlsCollapsed((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 bg-zinc-950/95 hover:bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-md text-xs font-medium text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-expanded={!controlsCollapsed}
        >
          {controlsCollapsed ? (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show Bar</span>
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide Bar</span>
            </>
          )}
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Solid surface, no backdrop-filter) */}
      <div
        className={`absolute bottom-3.5 left-1/2 -translate-x-1/2 w-[calc(100%-1.75rem)] max-w-[740px] transition-all duration-200 ${
          controlsCollapsed
            ? 'translate-y-6 opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100 pointer-events-auto'
        }`}
      >
        <div className="bg-zinc-950/95 border border-zinc-800 rounded-lg p-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div
              className="flex flex-wrap items-center gap-1"
              role="tablist"
              aria-label="Select 3D function station"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDepartment === null}
                onClick={() => onSelectDepartment(null)}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeDepartment === null
                    ? 'bg-cyan-400 text-black'
                    : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                All Teams
              </button>
              {DEPARTMENTS.map((dept) => {
                const selected = activeDepartment === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectDepartment(dept.id)}
                    style={
                      selected
                        ? { backgroundColor: dept.accentHex, color: '#000000' }
                        : { color: dept.accentHex }
                    }
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? ''
                        : 'hover:bg-zinc-900'
                    }`}
                  >
                    {dept.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => resetCameraTriggerRef.current?.()}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-amber-300 hover:bg-zinc-900 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Reset 3D view"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
