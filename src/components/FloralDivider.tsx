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
  const base =
    "pointer-events-none absolute top-0 max-w-none -translate-y-1/2 select-none opacity-90";
  const flip = side === "right" ? "scale-x-[-1]" : "";

  if (shape === "straight") {
    const rotate = orientation === "horizontal" ? "rotate-90" : "";
    const position =
      side === "center"
        ? "left-1/2 -translate-x-1/2"
        : side === "left"
          ? "-left-[55px] sm:-left-[70px]"
          : "-right-[55px] sm:-right-[70px]";
    return (
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className={`${base} h-[clamp(260px,36vw,420px)] w-auto ${rotate} ${flip} ${position}`}
        />
      </div>
    );
  }

  const position =
    side === "center"
      ? "left-1/2 -translate-x-1/2"
      : side === "left"
        ? "-left-[10px] sm:-left-[11px]"
        : "-right-[100px] sm:-right-[115px]";

  return (
    <div className="relative z-40 h-0" aria-hidden="true">
      <img
        src="/florals/rose-corner.webp"
        alt=""
        className={`${base} w-[250px] sm:w-[clamp(280px,34vw,420px)] ${flip} ${position}`}
      />
    </div>
  );
}
