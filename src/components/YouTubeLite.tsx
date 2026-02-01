import { useEffect, useRef } from "react";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

type YouTubeLiteProps = {
  id: string;
  title: string;
  className?: string;
  poster?:
    | "default"
    | "mqdefault"
    | "hqdefault"
    | "sddefault"
    | "maxresdefault";
  params?: string;
  playlist?: boolean;
  playlistCoverId?: string;
};

/**
 * Intégration YouTube légère et respectueuse de la vie privée via react-lite-youtube-embed.
 * - Pas de préchargement (utilise rel=prefetch au lieu de preload).
 * - Pas de cookies ni de préconnexion aux réseaux publicitaires par défaut.
 * - Miniatures WebP si disponibles pour réduire le poids.
 */
export default function YouTubeLite({
  id,
  title,
  className = "",
  poster = "hqdefault",
  params,
  playlist = false,
  playlistCoverId,
}: YouTubeLiteProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current) {
      const ytLite = wrapperRef.current.querySelector(".yt-lite");
      if (ytLite) {
        ytLite.setAttribute("role", "group");
      }
    }
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`rounded-xl overflow-hidden shadow-xl ${className}`.trim()}
    >
      <LiteYouTubeEmbed
        id={id}
        title={title}
        containerElement="div"
        // Préférer prefetch (non bloquant) au lieu de preload
        // La bibliothèque mappe toute valeur truthy rel -> 'prefetch', falsy -> 'preload'
        // Passer la chaîne 'prefetch' garantit qu'aucun preload n'est utilisé.
        rel="prefetch"
        // Maintien de la confidentialité par défaut (pas de cookies)
        cookie={false}
        // Éviter la préconnexion aux réseaux publicitaires
        adNetwork={false}
        // Utiliser les miniatures WebP si disponibles pour réduire la taille
        webp
        // Garder une qualité d'affiche modérée (hqdefault) pour équilibrer qualité/taille
        poster={poster}
        // Maintenir le ratio 16:9
        aspectWidth={16}
        aspectHeight={9}
        // Options transmises
        params={params}
        playlist={playlist}
        playlistCoverId={playlistCoverId}
      />
    </div>
  );
}
