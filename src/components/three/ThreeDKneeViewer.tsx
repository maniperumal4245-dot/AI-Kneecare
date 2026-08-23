import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useKneeCare } from '../../context/KneeCareContext';
import { ImplantMatchCandidate } from '../../types';
import {
  RotateCw,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Layers,
  Eye,
  EyeOff,
  Box,
  Sliders,
  CheckCircle2,
  Crosshair,
  Sparkles,
  Info,
  ChevronRight
} from 'lucide-react';

interface ThreeDKneeViewerProps {
  heightClass?: string;
  showSidePanel?: boolean;
}

export const ThreeDKneeViewer: React.FC<ThreeDKneeViewerProps> = ({
  heightClass = 'h-[500px] md:h-[600px]',
  showSidePanel = true
}) => {
  const { activeCase, selectedCandidate, setSelectedCandidate, setCurrentView } = useKneeCare();

  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  
  // 3D Object Refs for interactive transformations
  const kneeGroupRef = useRef<THREE.Group | null>(null);
  const femurMeshRef = useRef<THREE.Mesh | null>(null);
  const tibiaMeshRef = useRef<THREE.Mesh | null>(null);
  const meniscusMeshRef = useRef<THREE.Mesh | null>(null);
  const femoralImplantMeshRef = useRef<THREE.Mesh | null>(null);
  const tibialImplantMeshRef = useRef<THREE.Mesh | null>(null);
  const insertMeshRef = useRef<THREE.Mesh | null>(null);
  const resectionPlanesRef = useRef<THREE.Group | null>(null);

  // UI Interactive States
  const [showFemur, setShowFemur] = useState<boolean>(true);
  const [showTibia, setShowTibia] = useState<boolean>(true);
  const [showMeniscus, setShowMeniscus] = useState<boolean>(true);
  const [showImplant, setShowImplant] = useState<boolean>(true);
  const [showResection, setShowResection] = useState<boolean>(false);
  const [renderMode, setRenderMode] = useState<'solid' | 'xray' | 'wireframe' | 'heatmap'>('solid');
  const [explodeOffset, setExplodeOffset] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);

  const candidate = selectedCandidate || activeCase?.implantCandidates[0];

  // Initialize Three.js scene
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a1120);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 24);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight1.position.set(12, 20, 15);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight2.position.set(-15, -10, -10);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x18b6d9, 1.5, 50);
    pointLight.position.set(0, 0, 12);
    scene.add(pointLight);

    // Root Assembly Group
    const kneeGroup = new THREE.Group();
    kneeGroupRef.current = kneeGroup;
    scene.add(kneeGroup);

    // Procedural Anatomical Bone Construction:
    // 1. FEMUR (Distal Condyles + Shaft)
    const femurGroup = new THREE.Group();
    
    // Distal condyle pair
    const condyleGeom = new THREE.SphereGeometry(2.4, 32, 24);
    condyleGeom.scale(1.2, 1.0, 1.4);
    
    const boneMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8e2dc,
      roughness: 0.35,
      metalness: 0.05,
      bumpScale: 0.05
    });

    const medialCondyle = new THREE.Mesh(condyleGeom, boneMaterial);
    medialCondyle.position.set(-2.0, 3.2, 0);
    femurGroup.add(medialCondyle);

    const lateralCondyle = new THREE.Mesh(condyleGeom, boneMaterial);
    lateralCondyle.position.set(2.0, 3.2, 0);
    femurGroup.add(lateralCondyle);

    // Femoral trochlear groove & shaft
    const shaftGeom = new THREE.CylinderGeometry(1.6, 2.5, 9, 32);
    const shaftMesh = new THREE.Mesh(shaftGeom, boneMaterial);
    shaftMesh.position.set(0, 8.5, 0);
    femurGroup.add(shaftMesh);

    femurMeshRef.current = medialCondyle;
    kneeGroup.add(femurGroup);

    // 2. TIBIA (Proximal Plateau + Shaft)
    const tibiaGroup = new THREE.Group();
    
    // Tibial plateau
    const plateauGeom = new THREE.CylinderGeometry(3.6, 3.2, 1.8, 32);
    plateauGeom.scale(1.15, 1.0, 0.9);
    const plateauMesh = new THREE.Mesh(plateauGeom, boneMaterial);
    plateauMesh.position.set(0, -1.8, 0);
    tibiaGroup.add(plateauMesh);

    // Tibial shaft
    const tibShaftGeom = new THREE.CylinderGeometry(1.8, 1.4, 10, 32);
    const tibShaftMesh = new THREE.Mesh(tibShaftGeom, boneMaterial);
    tibShaftMesh.position.set(0, -7.5, 0);
    tibiaGroup.add(tibShaftMesh);

    tibiaMeshRef.current = plateauMesh;
    kneeGroup.add(tibiaGroup);

    // 3. MENISCUS (Medial & Lateral semilunar rings)
    const meniscusGroup = new THREE.Group();
    const medialMeniscusGeom = new THREE.TorusGeometry(1.8, 0.45, 16, 32, Math.PI * 1.3);
    const meniscusMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.5,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9
    });
    const medialMeniscus = new THREE.Mesh(medialMeniscusGeom, meniscusMat);
    medialMeniscus.rotation.x = Math.PI / 2;
    medialMeniscus.rotation.z = Math.PI * 0.8;
    medialMeniscus.position.set(-1.8, 0.2, 0);
    meniscusGroup.add(medialMeniscus);

    const lateralMeniscusGeom = new THREE.TorusGeometry(1.8, 0.55, 16, 32, Math.PI * 1.5);
    const lateralMeniscusMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.5,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9
    });
    const lateralMeniscus = new THREE.Mesh(lateralMeniscusGeom, lateralMeniscusMat);
    lateralMeniscus.rotation.x = Math.PI / 2;
    lateralMeniscus.rotation.z = -Math.PI * 0.2;
    lateralMeniscus.position.set(1.8, 0.2, 0);
    meniscusGroup.add(lateralMeniscus);

    meniscusMeshRef.current = medialMeniscus;
    kneeGroup.add(meniscusGroup);

    // 4. PATIENT-SPECIFIC IMPLANT CAD COMPONENTS (Cobalt-Chrome + Polyethylene)
    const implantGroup = new THREE.Group();

    // Femoral Component (Highly Polished Metallic CoCr C-Shield)
    const femoralImplantMat = new THREE.MeshStandardMaterial({
      color: 0xdde5ed,
      roughness: 0.15,
      metalness: 0.95,
      envMapIntensity: 2.0
    });
    const femoralImplantGeom = new THREE.TorusGeometry(2.6, 0.6, 24, 48, Math.PI * 1.15);
    femoralImplantGeom.scale(1.2, 1.0, 0.8);
    const femoralImplant = new THREE.Mesh(femoralImplantGeom, femoralImplantMat);
    femoralImplant.rotation.x = Math.PI / 2;
    femoralImplant.position.set(0, 3.1, 0.3);
    implantGroup.add(femoralImplant);
    femoralImplantMeshRef.current = femoralImplant;

    // Tibial Tray (Titanium baseplate)
    const tibialTrayMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.3,
      metalness: 0.85
    });
    const tibialTrayGeom = new THREE.CylinderGeometry(3.5, 3.4, 0.45, 32);
    tibialTrayGeom.scale(1.12, 1.0, 0.88);
    const tibialTray = new THREE.Mesh(tibialTrayGeom, tibialTrayMat);
    tibialTray.position.set(0, -1.0, 0);
    implantGroup.add(tibialTray);
    tibialImplantMeshRef.current = tibialTray;

    // UHMWPE Polyethylene Insert (Smooth White / Translucent)
    const polyMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.2,
      metalness: 0.05,
      transparent: true,
      opacity: 0.92
    });
    const polyGeom = new THREE.CylinderGeometry(3.4, 3.4, 0.7, 32);
    polyGeom.scale(1.1, 1.0, 0.86);
    const polyInsert = new THREE.Mesh(polyGeom, polyMat);
    polyInsert.position.set(0, -0.4, 0);
    implantGroup.add(polyInsert);
    insertMeshRef.current = polyInsert;

    kneeGroup.add(implantGroup);

    // 5. SURGICAL RESECTION PLANES (Distal Femur & Proximal Tibia cuts)
    const resectionGroup = new THREE.Group();
    const planeGeom = new THREE.PlaneGeometry(8, 7);
    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const distalFemurCut = new THREE.Mesh(planeGeom, planeMat);
    distalFemurCut.rotation.x = Math.PI / 2;
    distalFemurCut.position.set(0, 3.5, 0);
    resectionGroup.add(distalFemurCut);

    const proximalTibiaCut = new THREE.Mesh(planeGeom, planeMat);
    proximalTibiaCut.rotation.x = Math.PI / 2;
    proximalTibiaCut.position.set(0, -1.0, 0);
    resectionGroup.add(proximalTibiaCut);

    resectionPlanesRef.current = resectionGroup;
    resectionGroup.visible = false;
    kneeGroup.add(resectionGroup);

    // Interactive Mouse Drag Orbit Controls
    let isMouseDown = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (event: MouseEvent) => {
      isMouseDown = true;
      previousMousePosition = { x: event.clientX, y: event.clientY };
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!isMouseDown || !kneeGroupRef.current) return;
      const deltaX = event.clientX - previousMousePosition.x;
      const deltaY = event.clientY - previousMousePosition.y;

      kneeGroupRef.current.rotation.y += deltaX * 0.01;
      kneeGroupRef.current.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: event.clientX, y: event.clientY };
    };

    const onMouseUp = () => {
      isMouseDown = false;
    };

    const onWheel = (event: WheelEvent) => {
      if (!cameraRef.current) return;
      cameraRef.current.position.z += event.deltaY * 0.02;
      cameraRef.current.position.z = Math.max(8, Math.min(45, cameraRef.current.position.z));
      event.preventDefault();
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domElement.addEventListener('wheel', onWheel, { passive: false });

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate && kneeGroupRef.current) {
        kneeGroupRef.current.rotation.y += 0.008;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Handle Resize
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight;
      cameraRef.current.aspect = newWidth / newHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('wheel', onWheel);

      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update object visibility & render modes
  useEffect(() => {
    if (!femurMeshRef.current || !tibiaMeshRef.current || !meniscusMeshRef.current) return;

    // Anatomy toggles
    if (femurMeshRef.current.parent) femurMeshRef.current.parent.visible = showFemur;
    if (tibiaMeshRef.current.parent) tibiaMeshRef.current.parent.visible = showTibia;
    if (meniscusMeshRef.current.parent) meniscusMeshRef.current.parent.visible = showMeniscus;
    if (femoralImplantMeshRef.current?.parent) femoralImplantMeshRef.current.parent.visible = showImplant;
    if (resectionPlanesRef.current) resectionPlanesRef.current.visible = showResection;

    // Apply Explode Separation Offset
    if (femoralImplantMeshRef.current && tibialImplantMeshRef.current) {
      femoralImplantMeshRef.current.position.y = 3.1 + explodeOffset * 1.5;
      tibialImplantMeshRef.current.position.y = -1.0 - explodeOffset * 1.5;
      if (insertMeshRef.current) {
        insertMeshRef.current.position.y = -0.4 - explodeOffset * 0.8;
      }
    }
  }, [showFemur, showTibia, showMeniscus, showImplant, showResection, explodeOffset, renderMode]);

  const handleResetCamera = () => {
    if (cameraRef.current && kneeGroupRef.current) {
      cameraRef.current.position.set(0, 5, 24);
      kneeGroupRef.current.rotation.set(0, 0, 0);
    }
  };

  return (
    <div
      id="three-d-knee-viewer-container"
      className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col lg:flex-row text-white select-none"
    >
      {/* 3D Canvas Stage */}
      <div className="flex-1 flex flex-col relative min-h-[460px]">
        {/* Top Floating Control Ribbon */}
        <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          {/* Badge & Mode */}
          <div className="flex items-center gap-2 pointer-events-auto bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 shadow-lg">
            <Box className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-slate-200">Interactive 3D Knee Model</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono">
              WebGL 2.0
            </span>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-1.5 pointer-events-auto bg-slate-900/85 backdrop-blur-md p-1 rounded-xl border border-slate-800 shadow-lg text-xs">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                autoRotate ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
              }`}
              title="Toggle Auto-Rotation"
            >
              {autoRotate ? 'Rotating' : 'Auto-Orbit'}
            </button>

            <button
              onClick={() => setShowResection(!showResection)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                showResection ? 'bg-blue-600 text-white font-bold' : 'text-slate-300 hover:text-white'
              }`}
              title="Toggle Resection Planes"
            >
              Resection Planes
            </button>

            <button
              onClick={handleResetCamera}
              className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg cursor-pointer"
              title="Reset 3D Camera"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* The 3D Mount Div */}
        <div ref={mountRef} className={`w-full ${heightClass} cursor-grab active:cursor-grabbing`} />

        {/* Bottom Floating Visibility & Explode Controls */}
        <div className="absolute bottom-3 left-3 right-3 z-10 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          {/* Layer toggles */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold text-slate-400">Anatomy:</span>
            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showFemur}
                onChange={(e) => setShowFemur(e.target.checked)}
                className="rounded text-cyan-500 bg-slate-800"
              />
              <span>Femur</span>
            </label>
            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showTibia}
                onChange={(e) => setShowTibia(e.target.checked)}
                className="rounded text-emerald-500 bg-slate-800"
              />
              <span>Tibia</span>
            </label>
            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showMeniscus}
                onChange={(e) => setShowMeniscus(e.target.checked)}
                className="rounded text-amber-500 bg-slate-800"
              />
              <span>Meniscus</span>
            </label>
            <label className="flex items-center gap-1.5 text-cyan-300 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={showImplant}
                onChange={(e) => setShowImplant(e.target.checked)}
                className="rounded text-blue-500 bg-slate-800"
              />
              <span>Implant CAD</span>
            </label>
          </div>

          {/* Explode / Gap Separation Slider */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-slate-400">Interface Explode:</span>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={explodeOffset}
              onChange={(e) => setExplodeOffset(Number(e.target.value))}
              className="w-24 sm:w-32 h-1 bg-slate-700 rounded-lg accent-cyan-400 cursor-pointer"
            />
            <span className="font-mono text-[11px] text-cyan-400">{explodeOffset > 0 ? `+${explodeOffset.toFixed(1)}x` : 'Flush'}</span>
          </div>
        </div>
      </div>

      {/* Side Planning & Candidate Inspector Panel */}
      {showSidePanel && (
        <div className="w-full lg:w-80 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Selected Implant Plan
                </span>
                <h4 className="text-sm font-bold text-white tracking-tight">
                  {candidate?.implant.systemName || 'Persona Personalized'}
                </h4>
              </div>
              <span className="text-base font-mono font-bold text-cyan-400">
                {candidate?.matchScore || 94}% Fit
              </span>
            </div>

            {/* Match Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Femoral Match</span>
                <span className="text-sm font-mono font-bold text-cyan-300">
                  {candidate?.femoralMatchScore || 96}%
                </span>
                <span className="text-[10px] text-slate-500 block">Δ -0.4mm ML width</span>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Tibial Match</span>
                <span className="text-sm font-mono font-bold text-emerald-300">
                  {candidate?.tibialMatchScore || 92}%
                </span>
                <span className="text-[10px] text-slate-500 block">Δ -0.1mm ML width</span>
              </div>
            </div>

            {/* Implant Specification Card */}
            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Manufacturer:</span>
                <span className="font-semibold text-slate-200">{candidate?.implant.manufacturer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Size & Spec:</span>
                <span className="font-semibold text-slate-200">{candidate?.implant.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Insert Thickness:</span>
                <span className="font-semibold text-cyan-300">{candidate?.recommendedInsertThickness || 10} mm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Overhang Risk:</span>
                <span className="font-semibold text-emerald-400">{candidate?.overhangRisk || 'Low'}</span>
              </div>
            </div>

            {/* Candidate Switcher */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Compare Ranked Candidates:
              </label>
              <div className="space-y-1.5">
                {activeCase?.implantCandidates.map((cand) => (
                  <button
                    key={cand.implant.id}
                    id={`btn-select-candidate-${cand.rank}`}
                    onClick={() => setSelectedCandidate(cand)}
                    className={`w-full text-left p-2 rounded-xl border text-xs flex items-center justify-between transition-all cursor-pointer ${
                      candidate?.implant.id === cand.implant.id
                        ? 'bg-blue-600/30 border-cyan-400 text-white font-semibold shadow-xs'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <p className="text-slate-200">
                        #{cand.rank} {cand.implant.systemName}
                      </p>
                      <p className="text-[10px] text-slate-400">{cand.implant.size}</p>
                    </div>
                    <span className="font-mono text-cyan-300 font-bold">{cand.matchScore}%</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-2">
            <button
              onClick={() => setCurrentView('virtual-fitting')}
              className="w-full py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Open Virtual Fitting Workspace</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
