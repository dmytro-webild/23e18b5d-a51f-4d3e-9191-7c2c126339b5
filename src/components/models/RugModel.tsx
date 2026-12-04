import * as THREE from "three";
import { useMemo } from "react";
import { finishes, useParts } from "@/components/kit/codeModel";

type RugModelProps = {
  primaryColor?: string;
};

export default function RugModel({ primaryColor = "rgb(255, 113, 32)" }: RugModelProps) {
  const f = useParts(() => finishes(primaryColor), [primaryColor]);

  // Create a tufted rug shape with rounded corners
  const rugGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 3.2;
    const h = 2.4;
    const r = 0.3;
    const x = -w / 2;
    const y = -h / 2;

    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);

    const extrudeSettings = {
      steps: 1,
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 4,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.center();
    return geom;
  }, []);

  // Create star accent geometry for the tufted star logo on rug
  const starGeometry = useMemo(() => {
    const starShape = new THREE.Shape();
    const points = 5;
    const outerRadius = 0.65;
    const innerRadius = 0.28;

    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) starShape.moveTo(x, y);
      else starShape.lineTo(x, y);
    }
    starShape.closePath();

    const geom = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    geom.center();
    return geom;
  }, []);

  // Backing geometry
  const backingGeometry = useMemo(() => {
    const geom = new THREE.BoxGeometry(3.1, 2.3, 0.04);
    return geom;
  }, []);

  const customMaterials = useMemo(() => {
    const rugMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1e1b2e"),
      roughness: 0.85,
      metalness: 0.05,
      name: "rug-base",
    });

    const starMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ff7120"),
      roughness: 0.75,
      metalness: 0.1,
      name: "paint",
    });

    const borderMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#9333ea"),
      roughness: 0.8,
      metalness: 0.05,
      name: "border-tuft",
    });

    const backingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#111827"),
      roughness: 0.9,
      metalness: 0.0,
      name: "backing",
    });

    return { rugMat, starMat, borderMat, backingMat };
  }, []);

  return (
    <group name="tufted-rug-model">
      <group name="part-body">
        {/* Main Tufted Rug Body */}
        <mesh name="rug-base" geometry={rugGeometry} material={customMaterials.rugMat} position={[0, 0, 0]} />

        {/* Embossed Tufted Star Logo in Center */}
        <mesh name="star-logo" geometry={starGeometry} material={f.paint ?? customMaterials.starMat} position={[-0.7, 0, 0.07]} />

        {/* Tufted Text / Lettering Accents */}
        <mesh name="letter-accent-1" material={customMaterials.borderMat} position={[0.5, 0.4, 0.07]}>
          <boxGeometry args={[1.4, 0.28, 0.03]} />
        </mesh>
        <mesh name="letter-accent-2" material={f.paint ?? customMaterials.starMat} position={[0.5, -0.3, 0.07]}>
          <boxGeometry args={[1.4, 0.28, 0.03]} />
        </mesh>

        {/* Anti-slip Backing Layer */}
        <mesh name="backing" geometry={backingGeometry} material={customMaterials.backingMat} position={[0, 0, -0.06]} />
      </group>
    </group>
  );
}
