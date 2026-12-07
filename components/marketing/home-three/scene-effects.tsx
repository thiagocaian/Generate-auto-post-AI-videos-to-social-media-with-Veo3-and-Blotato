"use client";

/*
 * Desktop-only post-processing (tier 2, wide screens), loaded lazily so
 * phones never download it. Bloom is deliberately subtle: a high luminance
 * threshold means only the brightest data particles and the lit chip plate
 * pick up a soft halo. ACES tone mapping is applied here because the
 * composer bypasses the renderer's own tone mapping.
 */

import { EffectComposer, Bloom, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";

export default function SceneEffects() {
  return (
    <EffectComposer multisampling={4} enableNormalPass={false}>
      <Bloom mipmapBlur intensity={0.32} luminanceThreshold={0.82} luminanceSmoothing={0.18} radius={0.55} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
