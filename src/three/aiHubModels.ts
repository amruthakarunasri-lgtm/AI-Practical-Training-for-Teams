import * as THREE from 'three';
import { DepartmentId, DepartmentItem } from '../data/pitchContent';
import { ProceduralTextureSet } from './proceduralTextures';

export interface CentralCoreRig {
  group: THREE.Group;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  prismCore: THREE.Mesh;
  innerKernel: THREE.Mesh;
}

export interface DepartmentStationRig {
  id: DepartmentId;
  group: THREE.Group;
  sculptureGroup: THREE.Group;
  accentRing: THREE.Mesh;
  accentMaterial: THREE.MeshStandardMaterial;
  hitProxy: THREE.Mesh;
  basePosition: THREE.Vector3;
  curve: THREE.CatmullRomCurve3;
  conduitMesh: THREE.Mesh;
  conduitMaterial: THREE.MeshStandardMaterial;
}

export function buildCentralCore(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): CentralCoreRig {
  const group = new THREE.Group();

  const satinCeramic = new THREE.MeshStandardMaterial({
    color: 0x161b26,
    metalness: 0.35,
    roughness: 0.48,
  });

  const darkGraphite = new THREE.MeshStandardMaterial({
    color: 0x283244,
    metalness: 0.68,
    roughness: 0.34,
    roughnessMap: textures.brushedMetalRoughness,
  });

  const brushedSteel = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    metalness: 0.88,
    roughness: 0.2,
    anisotropy: 0.7,
    roughnessMap: textures.brushedMetalRoughness,
  });

  const glassPrismMat = new THREE.MeshPhysicalMaterial({
    color: 0x99f6e4,
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.85,
    transparent: true,
    opacity: isSoftwareGl ? 0.52 : 1,
    ior: 1.58,
    thickness: 1.2,
    clearcoat: 1.0,
    depthWrite: false,
  });

  const kernelMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x14b8a6,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.25,
  });

  // 1. Grounded contact shadow disc
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.4),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.01;
  group.add(shadowPlane);

  // 2. Stepped architectural plinth
  const plinthBottom = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.32, 0.22, 8),
    satinCeramic,
  );
  plinthBottom.position.y = 0.11;
  plinthBottom.receiveShadow = true;
  plinthBottom.castShadow = !isSoftwareGl;
  group.add(plinthBottom);

  const plinthCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 1.08, 0.16, 16),
    darkGraphite,
  );
  plinthCollar.position.y = 0.3;
  plinthCollar.castShadow = !isSoftwareGl;
  group.add(plinthCollar);

  // 3. Three structural support struts
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const strut = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 1.02, 0.18),
      darkGraphite,
    );
    strut.position.set(Math.cos(angle) * 0.82, 0.84, Math.sin(angle) * 0.82);
    strut.rotation.y = -angle;
    strut.rotation.z = 0.14;
    strut.castShadow = !isSoftwareGl;
    group.add(strut);
  }

  // 4. Outer brushed-steel gimbal ring
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.04, 0.046, 16, 64),
    brushedSteel,
  );
  outerRing.position.y = 1.44;
  outerRing.rotation.x = Math.PI / 5;
  outerRing.castShadow = !isSoftwareGl;
  group.add(outerRing);

  // 5. Inner teal accent gimbal ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.82, 0.034, 14, 56),
    kernelMat,
  );
  innerRing.position.y = 1.44;
  innerRing.rotation.y = Math.PI / 3;
  group.add(innerRing);

  // 6. Faceted optical glass prism
  const prismCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.58, 0),
    glassPrismMat,
  );
  prismCore.position.y = 1.44;
  prismCore.renderOrder = 2;
  group.add(prismCore);

  // 7. Inner core kernel
  const innerKernel = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.3, 1),
    kernelMat,
  );
  innerKernel.position.y = 1.44;
  group.add(innerKernel);

  return {
    group,
    outerRing,
    innerRing,
    prismCore,
    innerKernel,
  };
}

function createDepartmentSculpture(
  id: DepartmentId,
  bodyMat: THREE.Material,
  metalMat: THREE.Material,
  accentMat: THREE.Material,
): THREE.Group {
  const s = new THREE.Group();

  switch (id) {
    case 'prod': {
      const gearRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.07, 10, 24),
        metalMat,
      );
      gearRing.rotation.x = Math.PI / 2;
      gearRing.position.y = 0.18;
      s.add(gearRing);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const tooth = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.14, 0.14),
          metalMat,
        );
        tooth.position.set(Math.cos(a) * 0.39, 0.18, Math.sin(a) * 0.39);
        tooth.rotation.y = -a;
        s.add(tooth);
      }

      const pistonL = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.54, 16),
        bodyMat,
      );
      pistonL.position.set(-0.14, 0.33, 0);
      s.add(pistonL);

      const pistonR = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.7, 16),
        accentMat,
      );
      pistonR.position.set(0.14, 0.41, 0);
      s.add(pistonR);
      break;
    }

    case 'supply': {
      const crate1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.24, 0.32),
        bodyMat,
      );
      crate1.position.set(-0.16, 0.14, 0.06);
      s.add(crate1);

      const crate2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.36, 0.28),
        metalMat,
      );
      crate2.position.set(0.18, 0.2, -0.06);
      s.add(crate2);

      const crate3 = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.18, 0.22),
        accentMat,
      );
      crate3.position.set(-0.14, 0.36, 0.06);
      s.add(crate3);

      const routeArc = new THREE.Mesh(
        new THREE.TorusGeometry(0.36, 0.025, 10, 28, Math.PI),
        accentMat,
      );
      routeArc.position.y = 0.24;
      routeArc.rotation.y = Math.PI / 6;
      s.add(routeArc);
      break;
    }

    case 'fin': {
      const heights = [0.24, 0.42, 0.62];
      heights.forEach((h, idx) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, h, 0.18),
          idx === 2 ? accentMat : idx === 1 ? metalMat : bodyMat,
        );
        bar.position.set((idx - 1) * 0.2, h / 2 + 0.04, 0);
        s.add(bar);
      });

      const apex = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.12, 0),
        accentMat,
      );
      apex.position.set(0.2, 0.82, 0);
      s.add(apex);
      break;
    }

    case 'sales': {
      const pillarL = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.62, 0.18),
        bodyMat,
      );
      pillarL.position.set(-0.2, 0.32, 0);
      pillarL.rotation.z = -0.24;
      s.add(pillarL);

      const pillarR = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.62, 0.18),
        metalMat,
      );
      pillarR.position.set(0.2, 0.32, 0);
      pillarR.rotation.z = 0.24;
      s.add(pillarR);

      const keystone = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.16, 0),
        accentMat,
      );
      keystone.position.set(0, 0.68, 0);
      s.add(keystone);
      break;
    }

    case 'proc': {
      const spine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.06, 0.72, 14),
        metalMat,
      );
      spine.position.y = 0.36;
      s.add(spine);

      [-0.14, 0.14].forEach((offset, idx) => {
        const plate = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.08, 0.28),
          idx === 0 ? bodyMat : metalMat,
        );
        plate.position.set(offset * 0.5, 0.22 + idx * 0.22, 0);
        s.add(plate);
      });

      const crown = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.09, 0.24),
        accentMat,
      );
      crown.position.y = 0.68;
      crown.rotation.y = Math.PI / 4;
      s.add(crown);
      break;
    }

    case 'mkt': {
      const points = [
        new THREE.Vector2(0.06, 0.0),
        new THREE.Vector2(0.1, 0.22),
        new THREE.Vector2(0.26, 0.48),
        new THREE.Vector2(0.3, 0.56),
      ];
      const horn = new THREE.Mesh(
        new THREE.LatheGeometry(points, 24),
        metalMat,
      );
      horn.rotation.z = -Math.PI / 3;
      horn.position.set(-0.12, 0.36, 0);
      s.add(horn);

      const stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.09, 0.34, 12),
        bodyMat,
      );
      stand.position.set(-0.08, 0.17, 0);
      s.add(stand);

      const wave1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.2, 0.022, 10, 28),
        accentMat,
      );
      wave1.position.set(0.24, 0.48, 0);
      wave1.rotation.y = Math.PI / 2;
      s.add(wave1);

      const wave2 = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.018, 10, 28),
        accentMat,
      );
      wave2.position.set(0.34, 0.52, 0);
      wave2.rotation.y = Math.PI / 2;
      s.add(wave2);
      break;
    }

    case 'hr': {
      const coreCol = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.1, 0.48, 16),
        bodyMat,
      );
      coreCol.position.y = 0.24;
      s.add(coreCol);

      const nodeCoords: [number, number, number][] = [
        [0, 0.66, 0],
        [-0.24, 0.38, 0.16],
        [0.24, 0.38, -0.16],
      ];
      nodeCoords.forEach(([x, y, z], idx) => {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(idx === 0 ? 0.14 : 0.11, 20, 20),
          idx === 0 ? accentMat : metalMat,
        );
        orb.position.set(x, y, z);
        s.add(orb);
      });

      const linkRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.02, 10, 32),
        accentMat,
      );
      linkRing.position.y = 0.42;
      linkRing.rotation.x = Math.PI / 2.4;
      s.add(linkRing);
      break;
    }
  }

  return s;
}

export function buildDepartmentStation(
  dept: DepartmentItem,
  index: number,
  total: number,
  radius: number,
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean,
): DepartmentStationRig {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const basePosition = new THREE.Vector3(x, 0, z);

  const group = new THREE.Group();
  group.position.copy(basePosition);
  group.userData.departmentId = dept.id;

  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0x181e29,
    metalness: 0.35,
    roughness: 0.48,
  });

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.55,
    roughness: 0.42,
    roughnessMap: textures.brushedMetalRoughness,
  });

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.85,
    roughness: 0.2,
    roughnessMap: textures.brushedMetalRoughness,
  });

  const accentMaterial = new THREE.MeshStandardMaterial({
    color: dept.accentColorNum,
    emissive: dept.accentColorNum,
    emissiveIntensity: 0.38,
    metalness: 0.28,
    roughness: 0.26,
  });

  // 1. Contact shadow under station
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.75),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.01;
  group.add(shadow);

  // 2. Crisp white ceramic pedestal
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.72, 0.18, 8),
    pedestalMat,
  );
  pedestal.position.y = 0.09;
  pedestal.receiveShadow = true;
  pedestal.castShadow = !isSoftwareGl;
  group.add(pedestal);

  // 3. Colored accent collar ring
  const accentRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.6, 0.028, 10, 32),
    accentMaterial,
  );
  accentRing.rotation.x = Math.PI / 2;
  accentRing.position.y = 0.19;
  group.add(accentRing);

  // 4. Composite department sculpture
  const sculptureGroup = createDepartmentSculpture(
    dept.id,
    bodyMat,
    metalMat,
    accentMaterial,
  );
  sculptureGroup.position.y = 0.2;
  sculptureGroup.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = !isSoftwareGl;
      child.receiveShadow = true;
    }
  });
  group.add(sculptureGroup);

  // 5. Simplified invisible raycast hit proxy on layer 1
  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.78, 0.78, 1.35, 10),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitProxy.position.y = 0.68;
  hitProxy.layers.set(1);
  hitProxy.userData.departmentId = dept.id;
  group.add(hitProxy);

  // 6. Curved data conduit linking core to station
  const midPoint = new THREE.Vector3(x * 0.5, 0.26, z * 0.5);
  const startPoint = new THREE.Vector3(
    Math.cos(angle) * 1.18,
    0.24,
    Math.sin(angle) * 1.18,
  );
  const endPoint = new THREE.Vector3(
    Math.cos(angle) * (radius - 0.66),
    0.16,
    Math.sin(angle) * (radius - 0.66),
  );
  const curve = new THREE.CatmullRomCurve3([startPoint, midPoint, endPoint]);
  const conduitGeo = new THREE.TubeGeometry(curve, 28, 0.022, 8, false);
  const conduitMaterial = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    emissive: dept.accentColorNum,
    emissiveIntensity: 0.18,
    metalness: 0.55,
    roughness: 0.32,
  });
  const conduitMesh = new THREE.Mesh(conduitGeo, conduitMaterial);

  return {
    id: dept.id,
    group,
    sculptureGroup,
    accentRing,
    accentMaterial,
    hitProxy,
    basePosition,
    curve,
    conduitMesh,
    conduitMaterial,
  };
}
