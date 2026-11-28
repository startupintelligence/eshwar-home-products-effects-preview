import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

export default function ShaderPreview() {
  return (
    <div className="shader-layer" aria-label="Animated shader gradient">
      <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pixelDensity={1} fov={45}>
        <ShaderGradient
          animate="on"
          type="sphere"
          shader="defaults"
          control="props"
          color1="#b98b4b"
          color2="#e8d6b8"
          color3="#68442e"
          brightness={1.05}
          uSpeed={0.12}
          uStrength={1.2}
          uDensity={1.1}
          uFrequency={2.2}
          cDistance={3.8}
          cPolarAngle={90}
          cAzimuthAngle={180}
          grain="off"
          reflection={0.12}
        />
      </ShaderGradientCanvas>
    </div>
  );
}