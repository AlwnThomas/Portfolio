import { Canvas, useFrame, useThree } from '@react-three/fiber';
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';

const palette = {
  sage: '#587C6D',
  gold: '#8A6F3D',
  charcoal: '#151515',
  porcelain: '#FAF8F1',
};

function createNode(index, total) {
  const column = index / Math.max(total - 1, 1);
  const x = -2.2 + column * 10.6 + Math.sin(index * 0.77) * 0.72;
  const y = Math.sin(index * 1.09) * 2.65 + Math.cos(index * 0.31) * 0.56;

  return {
    baseX: x,
    baseY: y,
    phase: index * 0.41,
    speed: 0.14 + (index % 9) * 0.018,
    size: index % 11 === 0 ? 0.065 : 0.038,
  };
}

function DataMesh({ count = 130 }) {
  const pointsRef = useRef();
  const lineRef = useRef();
  const { mouse } = useThree();

  const nodes = useMemo(() => Array.from({ length: count }, (_, index) => createNode(index, count)), [count]);

  const connections = useMemo(() => {
    const pairs = [];
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const dx = nodes[i].baseX - nodes[j].baseX;
        const dy = nodes[i].baseY - nodes[j].baseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const sameFlow = Math.abs(nodes[i].baseX - nodes[j].baseX) < 1.45;
        if (distance < 1.5 && sameFlow && pairs.length < 155) pairs.push([i, j]);
      }
    }
    return pairs;
  }, [nodes]);

  const positions = useMemo(() => new Float32Array(nodes.length * 3), [nodes.length]);
  const linePositions = useMemo(() => new Float32Array(connections.length * 2 * 3), [connections.length]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const cursorX = mouse.x * 1.75;
    const cursorY = mouse.y * 1.05;

    nodes.forEach((node, index) => {
      const flow = Math.sin(t * node.speed + node.phase) * 0.11;
      const driftY = Math.cos(t * node.speed * 1.45 + node.phase) * 0.16;
      const distance = Math.hypot(node.baseX / 5.8 - cursorX, node.baseY / 3.4 - cursorY);
      const proximity = Math.max(0, 1 - distance / 1.15);
      const bendX = cursorX * proximity * 0.2;
      const bendY = cursorY * proximity * 0.18;

      positions[index * 3] = node.baseX + flow + bendX;
      positions[index * 3 + 1] = node.baseY + driftY + bendY;
      positions[index * 3 + 2] = 0;
    });

    let pointer = 0;
    connections.forEach(([a, b]) => {
      linePositions[pointer++] = positions[a * 3];
      linePositions[pointer++] = positions[a * 3 + 1];
      linePositions[pointer++] = 0;
      linePositions[pointer++] = positions[b * 3];
      linePositions[pointer++] = positions[b * 3 + 1];
      linePositions[pointer++] = 0;
    });

    if (pointsRef.current) pointsRef.current.geometry.attributes.position.needsUpdate = true;
    if (lineRef.current) lineRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group position={[1.25, 0.1, 0]}>
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={palette.sage} transparent opacity={0.19} />
      </lineSegments>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={palette.sage} size={0.05} transparent opacity={0.78} sizeAttenuation />
      </points>
    </group>
  );
}

function FlowCurves() {
  const group = useRef();
  const packets = useRef([]);

  const curves = useMemo(
    () => [
      new THREE.CubicBezierCurve3(
        new THREE.Vector3(-2.9, -2.25, 0),
        new THREE.Vector3(-0.1, 2.55, 0),
        new THREE.Vector3(3.7, -2.2, 0),
        new THREE.Vector3(7.65, 1.2, 0)
      ),
      new THREE.CubicBezierCurve3(
        new THREE.Vector3(-3.1, 1.85, 0),
        new THREE.Vector3(-0.35, -1.5, 0),
        new THREE.Vector3(4.2, 2.6, 0),
        new THREE.Vector3(7.55, -1.45, 0)
      ),
      new THREE.CubicBezierCurve3(
        new THREE.Vector3(-3.2, -0.15, 0),
        new THREE.Vector3(0.9, 0.9, 0),
        new THREE.Vector3(3.35, -0.85, 0),
        new THREE.Vector3(7.85, 0.05, 0)
      ),
      new THREE.CubicBezierCurve3(
        new THREE.Vector3(-2.2, 2.65, 0),
        new THREE.Vector3(0.2, 1.2, 0),
        new THREE.Vector3(5.25, 1.5, 0),
        new THREE.Vector3(7.15, 2.35, 0)
      ),
    ],
    []
  );

  const geometries = useMemo(
    () => curves.map((curve) => new THREE.BufferGeometry().setFromPoints(curve.getPoints(120))),
    [curves]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.z = Math.sin(t * 0.16) * 0.014;
      group.current.position.y = Math.sin(t * 0.22) * 0.08;
    }

    packets.current.forEach((mesh, index) => {
      if (!mesh) return;
      const curve = curves[index % curves.length];
      const progress = (t * (0.07 + (index % 4) * 0.009) + index * 0.13) % 1;
      const point = curve.getPoint(progress);
      mesh.position.set(point.x, point.y, 0.04 + index * 0.002);
      const pulse = 0.72 + Math.sin(t * 2.2 + index) * 0.18;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={group} position={[1.15, 0, 0]}>
      {geometries.map((geometry, index) => (
        <line key={`curve-${index}`} geometry={geometry}>
          <lineBasicMaterial
            color={index === 1 || index === 3 ? palette.gold : palette.sage}
            transparent
            opacity={index === 2 ? 0.34 : 0.24}
          />
        </line>
      ))}
      {Array.from({ length: 18 }, (_, index) => (
        <mesh key={`packet-${index}`} ref={(element) => (packets.current[index] = element)}>
          <circleGeometry args={[0.07, 28]} />
          <meshBasicMaterial color={index % 4 === 0 ? palette.gold : palette.sage} transparent opacity={0.76} />
        </mesh>
      ))}
    </group>
  );
}

function StageNodes() {
  const group = useRef();
  const rings = useRef([]);

  const nodes = [
    { x: -1.6, y: -2.15, color: palette.sage },
    { x: 1.25, y: 1.95, color: palette.gold },
    { x: 4.15, y: -1.65, color: palette.sage },
    { x: 7.15, y: 1.0, color: palette.charcoal },
  ];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) group.current.rotation.z = Math.sin(t * 0.11) * 0.01;
    rings.current.forEach((ring, index) => {
      if (!ring) return;
      const scale = 1 + Math.sin(t * 1.35 + index * 0.9) * 0.13;
      ring.scale.setScalar(scale);
      ring.rotation.z += 0.003 + index * 0.0005;
    });
  });

  return (
    <group ref={group} position={[1.15, 0, 0.05]}>
      {nodes.map((node, index) => (
        <group key={index} position={[node.x, node.y, 0.08]}>
          <mesh>
            <circleGeometry args={[0.21, 48]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.88} />
          </mesh>
          <mesh ref={(element) => (rings.current[index] = element)}>
            <ringGeometry args={[0.34, 0.365, 56]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.23} />
          </mesh>
          <mesh>
            <ringGeometry args={[0.58, 0.595, 64]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.08} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DecisionCore() {
  const group = useRef();
  const orbitals = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.z = Math.sin(t * 0.18) * 0.04;
      group.current.scale.setScalar(1 + Math.sin(t * 0.9) * 0.018);
    }
    orbitals.current.forEach((orbital, index) => {
      if (!orbital) return;
      orbital.rotation.z += 0.0035 + index * 0.0022;
    });
  });

  return (
    <group ref={group} position={[8.45, 0.1, 0.12]}>
      <mesh>
        <circleGeometry args={[0.48, 72]} />
        <meshBasicMaterial color={palette.charcoal} transparent opacity={0.9} />
      </mesh>
      <mesh ref={(element) => (orbitals.current[0] = element)}>
        <ringGeometry args={[0.82, 0.845, 96]} />
        <meshBasicMaterial color={palette.sage} transparent opacity={0.28} />
      </mesh>
      <mesh ref={(element) => (orbitals.current[1] = element)} rotation={[0, 0, Math.PI / 4]}>
        <ringGeometry args={[1.16, 1.18, 96]} />
        <meshBasicMaterial color={palette.gold} transparent opacity={0.19} />
      </mesh>
      <mesh ref={(element) => (orbitals.current[2] = element)} rotation={[0, 0, Math.PI / 2]}>
        <ringGeometry args={[1.48, 1.495, 120]} />
        <meshBasicMaterial color={palette.sage} transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

function MicroBars() {
  const group = useRef();
  const bars = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) group.current.position.y = Math.sin(t * 0.4) * 0.06;
    bars.current.forEach((bar, index) => {
      if (!bar) return;
      const height = 0.28 + Math.abs(Math.sin(t * 1.2 + index * 0.7)) * 0.52;
      bar.scale.y = height;
    });
  });

  return (
    <group ref={group} position={[5.75, -2.85, 0.09]}>
      {Array.from({ length: 18 }, (_, index) => (
        <mesh key={index} ref={(element) => (bars.current[index] = element)} position={[index * 0.16, 0, 0]}>
          <boxGeometry args={[0.055, 0.72, 0.01]} />
          <meshBasicMaterial color={index % 5 === 0 ? palette.gold : palette.sage} transparent opacity={0.2 + (index % 4) * 0.04} />
        </mesh>
      ))}
    </group>
  );
}

export default function DataPipelineField() {
  return (
    <div className="data-field" aria-hidden="true">
      <Canvas orthographic camera={{ position: [0, 0, 10], zoom: 70 }} dpr={[1, 1.8]}>
        <DataMesh />
        <FlowCurves />
        <StageNodes />
        <DecisionCore />
        <MicroBars />
      </Canvas>
    </div>
  );
}
