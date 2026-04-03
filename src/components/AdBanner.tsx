import { useActiveBanners } from "@/hooks/useBanners";

interface AdBannerProps {
  position: "top" | "inline";
  className?: string;
}

const AdBanner = ({ position, className = "" }: AdBannerProps) => {
  const { data: banners } = useActiveBanners(position);

  if (!banners || banners.length === 0) {
    // Show placeholder
    const width = position === "top" ? 728 : 336;
    const height = position === "top" ? 90 : 280;
    return (
      <div className={`flex justify-center ${className}`}>
        <div
          className="bg-muted/50 border border-dashed border-border rounded flex items-center justify-center text-muted-foreground text-xs font-body"
          style={{ width, height, maxWidth: "100%" }}
        >
          Publicidade {width}×{height}
        </div>
      </div>
    );
  }

  // Pick a random banner from available ones
  const banner = banners[Math.floor(Math.random() * banners.length)];

  const img = (
    <img
      src={banner.image_url}
      alt={banner.name}
      className={`block mx-auto ${position === "top" ? "max-h-[90px]" : "max-h-[280px]"}`}
      style={{
        maxWidth: "100%",
        width: position === "top" ? 728 : 336,
        height: position === "top" ? 90 : 280,
        objectFit: "cover",
      }}
    />
  );

  return (
    <div className={`flex justify-center ${className}`}>
      {banner.link_url ? (
        <a href={banner.link_url} target="_blank" rel="noopener noreferrer">
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  );
};

export default AdBanner;
