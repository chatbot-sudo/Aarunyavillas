const WIDTHS = [400, 800, 1200, 2000];
const OPTIMIZED_DIR = "/floor-plans";

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const toBase = (originalPath) => {
  if (!originalPath) return null;
  if (!originalPath.includes("/2d floor plans/")) return null;
  const filename = originalPath.split("/").pop();
  return `${OPTIMIZED_DIR}/${slugify(filename)}`;
};

const buildSrcSet = (base, ext) =>
  WIDTHS.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");

const FloorPlanImage = ({
  src,
  alt,
  className,
  sizes,
  variant = "full",
  ...rest
}) => {
  const base = toBase(src);

  if (!base) {
    return <img src={src} alt={alt} className={className} {...rest} />;
  }

  if (variant === "thumb") {
    return (
      <picture style={{ display: "contents" }}>
        <source srcSet={`${base}-400.avif`} type="image/avif" />
        <source srcSet={`${base}-400.webp`} type="image/webp" />
        <img
          src={`${base}-400.webp`}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={className}
          {...rest}
        />
      </picture>
    );
  }

  const defaultSizes =
    sizes ||
    "(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 60vw";

  return (
    <picture style={{ display: "contents" }}>
      <source
        type="image/avif"
        srcSet={buildSrcSet(base, "avif")}
        sizes={defaultSizes}
      />
      <source
        type="image/webp"
        srcSet={buildSrcSet(base, "webp")}
        sizes={defaultSizes}
      />
      <img
        src={`${base}-1200.webp`}
        alt={alt}
        loading="eager"
        decoding="async"
        className={className}
        {...rest}
      />
    </picture>
  );
};

export default FloorPlanImage;
