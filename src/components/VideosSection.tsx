import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Search,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { content, format } from "../content";
import { youtubeService } from "../services/youtubeService";
import type { Video } from "../types/music";
import { SectionHeading } from "./SectionHeading";

export function VideosSection() {
  const [query, setQuery] = useState("");
  const [allVideos, setAllVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const videos = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
    return allVideos.filter((video) =>
      video.title.toLocaleLowerCase("pt-BR").includes(normalizedQuery),
    );
  }, [allVideos, query]);
  const videosPerPage = 5;
  const pageCount = Math.ceil(videos.length / videosPerPage);
  const visibleVideos = videos.slice(
    currentPage * videosPerPage,
    (currentPage + 1) * videosPerPage,
  );

  useEffect(() => {
    const controller = new AbortController();
    youtubeService.load(controller.signal)
      .then((loadedVideos) => {
        if (!controller.signal.aborted) setAllVideos(loadedVideos);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Não foi possível atualizar os vídeos:", error);
        setAllVideos(youtubeService.savedVideos());
        setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCurrentPage(0);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setCurrentPage(0);
  }

  function changePage(direction: "previous" | "next") {
    setCurrentPage((page) =>
      direction === "next"
        ? Math.min(page + 1, pageCount - 1)
        : Math.max(page - 1, 0),
    );
  }

  return (
    <section className="content-section videos-section" id="videos">
      <SectionHeading
        eyebrow={content.videos.eyebrow}
        title={content.videos.title}
        description={content.videos.description}
      />
      <div className="videos-content">
        <form className="video-search" onSubmit={handleSearch}>
          <label htmlFor="video-search">{content.videos.searchLabel}</label>
          <div>
            <input
              id="video-search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder={content.videos.searchPlaceholder}
            />
            <button type="submit" aria-label={content.videos.searchButton}>
              <Search size={19} />
            </button>
          </div>
        </form>
        <div className="carousel-controls">
          <button
            type="button"
            onClick={() => changePage("previous")}
            aria-label={content.videos.previousPage}
            disabled={currentPage === 0}
          >
            <ChevronLeft size={19} />
          </button>
          <span aria-live="polite">
            {pageCount ? `${currentPage + 1} / ${pageCount}` : "0 / 0"}
          </span>
          <button
            type="button"
            onClick={() => changePage("next")}
            aria-label={content.videos.nextPage}
            disabled={currentPage >= pageCount - 1}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
      {isLoading && (
        <p className="feedback" role="status">
          {content.videos.loading}
        </p>
      )}
      {hasError && (
        <p className="feedback" role="status">{content.videos.updateError}</p>
      )}
      {!isLoading && videos.length === 0 && (
        <p className="video-empty">
          {content.videos.empty}
        </p>
      )}
      {visibleVideos.length > 0 && (
        <div className="video-carousel">
          {visibleVideos.map((video) => (
            <article className="video-card" key={video.id}>
              <a
                className="video-thumbnail"
                href={video.url}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={video.thumbnail}
                  alt={format(content.videos.thumbnailAlt, { title: video.title })}
                />
                <span>
                  <Play size={17} fill="currentColor" />
                </span>
              </a>
              <div className="video-card-body">
                <p>
                  {new Intl.DateTimeFormat("pt-BR", {
                    month: "short",
                    year: "numeric",
                  }).format(new Date(video.publishedAt))}
                </p>
                <h3>{video.title}</h3>
                <span className="video-instrument">
                  {video.instrumento || content.videos.instrumentFallback}
                </span>
                <a href={video.url} target="_blank" rel="noreferrer">
                  {content.videos.watch} <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
      <a
        className="channel-link"
        href={content.site.youtubeUrl}
        target="_blank"
        rel="noreferrer"
      >
        {content.videos.channelLink} <ExternalLink size={16} />
      </a>
    </section>
  );
}
