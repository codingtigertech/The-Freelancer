export default function HeroBackground() {
  return (
    <>
      <div className="absolute -left-48 -top-32 h-152 w-152 rounded-full bg-primary/12 blur-[140px]" />

      <div className="absolute top-1/2 -right-40 h-112 w-md -translate-y-1/2 rounded-full bg-primary/10 blur-[130px]" />

      <div className="absolute -bottom-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/8 blur-[120px]" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          WebkitMaskImage: `
            radial-gradient(
              ellipse 85% 85% at center,
              black 40%,
              rgba(0,0,0,.92) 65%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent,
              black 12%,
              black 88%,
              transparent
            ),
            linear-gradient(
              to bottom,
              transparent,
              black 12%,
              black 88%,
              transparent
            )
          `,
          WebkitMaskComposite: "source-in",
          maskImage: `
            radial-gradient(
              ellipse 85% 85% at center,
              black 40%,
              rgba(0,0,0,.92) 65%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent,
              black 12%,
              black 88%,
              transparent
            ),
            linear-gradient(
              to bottom,
              transparent,
              black 12%,
              black 88%,
              transparent
            )
          `,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(94,215,96,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(94,215,96,0.12)_1px,transparent_1px)] bg-size-[60px_60px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[60px_60px]" />

        <div className="absolute inset-0 opacity-[0.15] mix-blend-soft-light bg-[radial-gradient(circle_at_center,#ffffff_0.8px,transparent_1px)] bg-size-[14px_14px]" />
      </div>

      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-background to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
    </>
  );
}
