type Shape = "L" | "straight";
type Orientation = "horizontal" | "vertical";
type Side = "left" | "right" | "center";

type Props = {
  side: Side;
  shape?: Shape;
  /** Only used when shape is "straight". */
  orientation?: Orientation;
};

/**
 * A zero-height decorative layer centered on the boundary between two
 * sections. `side` anchors the artwork to that edge ("left"/"right") or
 * centers it on the boundary ("center"); edge placements mirror the art so
 * it always opens inward, toward the page content. A "straight" spray runs
 * "vertical" (hugging the edge) or "horizontal" (spanning across it).
 */
export function FloralDivider({
  side,
  shape = "L",
  orientation = "vertical",
}: Props) {
  const flip = side === "right" ? "scale-x-[-1]" : "";

  if (shape === "straight") {
    if (orientation === "horizontal") {
      const position =
        side === "center"
          ? "left-1/2 -translate-x-1/2"
          : side === "left"
            ? "left-[15vw]"
            : "right-[15vw]";
      return (
        <div className="relative z-40 h-0" aria-hidden="true">
          <img
            src="/florals/rose-vertical.png"
            alt=""
            className={`pointer-events-none absolute top-0 z-30 block max-w-none w-[100px] -translate-y-1/2 select-none rotate-90 scale-y-[-1] ${position}`}
          />
        </div>
      );
    }

    const position =
      side === "center"
        ? "left-1/2 -translate-x-1/2"
        : side === "left"
          ? "left-[0px] scale-x-[-1]"
          : "right-[0px] scale-x-[1]";
    return (
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className={`pointer-events-none absolute top-15 z-30 block max-w-none w-[130px] h-[250px] -translate-y-1/2 select-none rotate-0 ${position}`}
        />
      </div>
    );
  }

  const base =
    "pointer-events-none absolute top-0 max-w-none -translate-y-1/2 select-none opacity-90";
  const position =
    side === "center"
      ? "left-1/2 -translate-x-1/2"
      : side === "left"
        ? "-left-[6px] sm:-left-[10px] md:-left-[10px] lg:-left-[11px] xl:-left-[11px]"
        : "-right-[70px] sm:-right-[100px] md:-right-[105px] lg:-right-[110px] xl:-right-[115px]";

  return (
    <div className="relative z-40 h-0" aria-hidden="true">
      <img
        src="/florals/rose-corner.webp"
        alt=""
        className={`${base} w-[180px] sm:w-[250px] md:w-[300px] lg:w-[360px] xl:w-[420px] ${flip} ${position}`}
      />
    </div>
  );
}
