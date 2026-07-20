import mimirCharacter from "../assets/mimir-character.png";

/**
 * The Mimir character medallion.
 * size="rail"  -> used as the wordmark logo at the top of the nav rail
 * size="avatar"-> used as the Mimir contact avatar in the channel list
 */
export default function MimirPulse({ size = "avatar", className = "" }) {
  const dimensions = size === "rail" ? "w-[46px] h-[46px]" : "w-full h-full";

  return (
    <img
      src={mimirCharacter}
      alt="Мимир"
      className={`${dimensions} rounded-full object-cover ${className}`}
      style={
        size === "rail"
          ? {
              border: "1px solid #2A332C",
              boxShadow:
                "0 0 0 3px #0D120F, 0 0 10px rgba(185,141,85,0.15)",
            }
          : undefined
      }
    />
  );
}
