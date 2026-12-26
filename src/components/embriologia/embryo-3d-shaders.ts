import type * as ThreeNS from "three";

/**
 * Shaders GLSL orgânicos e utilitários de animação 3D real (Fase 3).
 *
 * - `createZonaCorticalMaterial`: Shader GLSL Fresnel translúcido para a zona pelúcida
 *   com propagação de onda de Ca²⁺ (reação cortical / bloqueio da poliespermia).
 * - `createBlastocoelFluidMaterial`: Shader GLSL de fluido osmótico vivo para a blastocele.
 * - `updateFlagellumGeometry`: Deforma os vértices de um flagelo 3D por onda senoidal
 *   progressiva (batimento flagelar real dos espermatozoides).
 */

export interface ZonaCorticalUniforms {
  readonly [uniform: string]: ThreeNS.IUniform<unknown>;
  readonly uTime: ThreeNS.IUniform<number>;
  readonly uCorticalWave: ThreeNS.IUniform<number>;
  readonly uOpacity: ThreeNS.IUniform<number>;
  readonly uHardened: ThreeNS.IUniform<number>;
}

export function createZonaCorticalMaterial(THREE: typeof ThreeNS): {
  material: ThreeNS.ShaderMaterial;
  uniforms: ZonaCorticalUniforms;
} {
  const uniforms: ZonaCorticalUniforms = {
    uTime: { value: 0 },
    uCorticalWave: { value: 0 },
    uOpacity: { value: 0.42 },
    uHardened: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      uniform float uTime;
      uniform float uCorticalWave;

      void main() {
        vLocalPos = position;
        // Micro-ondulação orgânica + pulso de onda cortical ao longo do eixo X (ponto de entrada do espermatozoide)
        float waveDist = abs((position.x / 1.8) - (1.0 - uCorticalWave * 2.0));
        float corticalBump = exp(-waveDist * waveDist * 18.0) * sin(uCorticalWave * 3.14159) * 0.08;
        vec3 displaced = position + normal * (sin(position.y * 5.0 + uTime * 2.0) * 0.012 + corticalBump);

        vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      uniform float uTime;
      uniform float uCorticalWave;
      uniform float uOpacity;
      uniform float uHardened;

      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.1);
        vec3 baseGold = vec3(0.95, 0.78, 0.34);
        vec3 hardenedCyan = vec3(0.32, 0.76, 0.96);
        vec3 baseCol = mix(baseGold, hardenedCyan, uHardened * 0.48);

        // Onda luminosa de Ca²⁺ varrendo a zona pelúcida da direita (+X) para a esquerda (-X)
        float waveFront = 1.0 - uCorticalWave * 2.0;
        float dist = abs((vLocalPos.x / 1.8) - waveFront);
        float waveGlow = exp(-dist * dist * 24.0) * sin(clamp(uCorticalWave, 0.0, 1.0) * 3.14159);

        vec3 col = baseCol + vec3(0.45, 0.88, 1.0) * waveGlow * 1.15;
        float alpha = clamp((0.14 + fresnel * 0.78 + waveGlow * 0.55) * uOpacity, 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  return { material, uniforms };
}

export interface BlastocoelFluidUniforms {
  readonly [uniform: string]: ThreeNS.IUniform<unknown>;
  readonly uTime: ThreeNS.IUniform<number>;
  readonly uOpacity: ThreeNS.IUniform<number>;
}

export function createBlastocoelFluidMaterial(THREE: typeof ThreeNS): {
  material: ThreeNS.ShaderMaterial;
  uniforms: BlastocoelFluidUniforms;
} {
  const uniforms: BlastocoelFluidUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.48 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vPos;
      uniform float uTime;

      void main() {
        vPos = position;
        float ripple = sin(position.x * 6.0 + uTime * 2.4) * cos(position.y * 6.0 - uTime * 1.9) * 0.025;
        vec3 displaced = position + normal * ripple;
        vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vPos;
      uniform float uTime;
      uniform float uOpacity;

      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.7);
        float caustic = 0.5 + 0.5 * sin(vPos.x * 9.0 + uTime * 2.2) * cos(vPos.z * 9.0 - uTime * 1.6);
        vec3 deepAqua = vec3(0.08, 0.48, 0.78);
        vec3 brightCyan = vec3(0.42, 0.85, 0.98);
        vec3 col = mix(deepAqua, brightCyan, fresnel * 0.65 + caustic * 0.35);
        gl_FragColor = vec4(col, (0.28 + fresnel * 0.52) * uOpacity);
      }
    `,
  });

  return { material, uniforms };
}

/** Cria uma geometria de linha 3D para o flagelo de um espermatozoide (16 segmentos). */
export function createFlagellumGeometry(THREE: typeof ThreeNS, segments = 16): ThreeNS.BufferGeometry {
  const positions = new Float32Array((segments + 1) * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
}

/** Atualiza os vértices do flagelo com onda senoidal progressiva (nado 3D real!). */
export function updateFlagellumGeometry(
  geo: ThreeNS.BufferGeometry,
  elapsed: number,
  phase: number,
  length = 1.05,
) {
  const pos = geo.attributes.position as ThreeNS.BufferAttribute;
  const count = pos.count;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1); // 0 na peça intermediária -> 1 na ponta do flagelo
    const x = 0.14 + u * length;
    const amp = 0.03 + u * 0.16;
    const y = Math.sin(elapsed * 13.5 + phase - u * 7.5) * amp;
    const z = Math.cos(elapsed * 13.5 + phase - u * 7.5) * amp * 0.45;
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
}
