import { useRef, useMemo, useCallback, useState } from "react";
import { Box, Alert } from "@cloudscape-design/components";
import VideoJS from "./components/VideoJS";
import { useParams } from "react-router";
import { useLambdaPresignedUrl } from "@/hooks/useLambdaPresignedUrl";
import "./hlsjsSourceHandler";
import { isValidUuid } from "@/utils/validateUuid";
import type videojs from "video.js";
import type { Uuid } from "@/types/tams";

export const HlsPlayer = () => {
  const { type, id } = useParams<{ type: string; id: Uuid }>();
  // The route values become the path of the signed manifest URL, so accept only the expected ones.
  const isValidAddress =
    (type === "flows" || type === "sources") && !!id && isValidUuid(id);
  const { url, isLoading } = useLambdaPresignedUrl(
    isValidAddress ? type : "",
    isValidAddress ? id : "",
  );
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const videoJsOptions: Parameters<typeof videojs>[1] = useMemo(
    () => ({
      liveui: true,
      autoplay: true,
      controls: true,
      responsive: true,
      fluid: true,
      bigPlayButton: false,
      sources: [
        {
          src: url!,
          type: "application/x-mpegURL",
        },
      ],
    }),
    [url],
  );

  const playerReady = useCallback((player: ReturnType<typeof videojs>) => {
    playerRef.current = player;
    player.on("error", () => {
      const err = player.error();
      if (err) {
        setError(err.message || `Playback error (code ${err.code})`);
      }
    });
  }, []);

  if (!isValidAddress) {
    return (
      <Alert type="error" header="Invalid player address">
        The address must name a flow or source by its id.
      </Alert>
    );
  }

  return (
    <Box textAlign="center">
      {error && (
        <Alert type="error" header="Playback error">
          {error}
        </Alert>
      )}
      {!isLoading && !error && (
        <VideoJS options={videoJsOptions} onReady={playerReady} />
      )}
    </Box>
  );
};

export default HlsPlayer;
