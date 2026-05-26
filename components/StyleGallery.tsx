"use client";

import Image from "next/image";
import { ArrowUp, Check, ChevronLeft, ChevronRight, Copy, Heart, Search, SlidersHorizontal, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, memo } from "react";
import type { Artist } from "@/data/artists";
import { getPrompt, movementFilters, siteConfig } from "@/data/artists";

type StyleGalleryProps = {
  artists: Artist[];
  promptTemplate: string;
};

const favoritesKey = "qiaomu-artist-style:favorites";
const DEBOUNCE_MS = 200;
const SCROLL_THRESHOLD = 600;
const MOUSEMOVE_THROTTLE = 16;

/* ------------------------------------------------------------------ */
/*  Image helpers                                                       */
/* ------------------------------------------------------------------ */

type ArtworkImageProps = {
  artist: Artist;
  alt: string;
  className: string;
  height: number;
  src?: string;
  priority?: boolean;
  width: number;
  onLoad?: () => void;
};

function getThumbnailSrc(src: string) {
  return src.replace("/generated/", "/generated/thumbs/");
}

function ArtworkImage({ artist, alt, className, height, priority = false, src = artist.image, width, onLoad }: ArtworkImageProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const failed = failedImage === src;

  if (failed) {
    return (
      <div aria-label={alt} className={`${className} imageFallback`} role="img">
        <span>{artist.chineseName}</span>
        <strong>{artist.displayName}</strong>
        <em>图片待生成</em>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      height={height}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailedImage(src)}
      onLoad={onLoad}
      priority={priority}
      fetchPriority={priority ? "high" : "low"}
      quality={85}
      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
      src={src}
      width={width}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Hover Zoom Preview (uses thumbnail, throttled)                      */
/* ------------------------------------------------------------------ */

const PREVIEW_SIZE = 280;
const PREVIEW_GAP = 16;
const PREVIEW_PADDING = 12;

type HoverZoomPreviewProps = {
  artist: Artist;
  mouseX: number;
  mouseY: number;
  buttonRect: DOMRect | null;
};

function HoverZoomPreview({ artist, mouseX, mouseY, buttonRect }: HoverZoomPreviewProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !buttonRect) return null;

  let left = buttonRect.left + mouseX + PREVIEW_GAP;
  let top = buttonRect.top + mouseY - PREVIEW_SIZE / 2;

  if (left + PREVIEW_SIZE + PREVIEW_PADDING > window.innerWidth) {
    left = buttonRect.right - PREVIEW_SIZE - PREVIEW_GAP;
  }
  if (left < PREVIEW_PADDING) left = PREVIEW_PADDING;
  if (top + PREVIEW_SIZE + PREVIEW_PADDING > window.innerHeight) {
    top = window.innerHeight - PREVIEW_SIZE - PREVIEW_PADDING;
  }
  if (top < PREVIEW_PADDING) top = PREVIEW_PADDING;

  return (
    <div
      className="hoverZoomPreview"
      style={{
        position: "fixed",
        left,
        top,
        width: PREVIEW_SIZE,
        height: PREVIEW_SIZE,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <Image
        alt=""
        className="hoverZoomImage"
        fill
        onError={() => setFailed(true)}
        quality={70}
        sizes={`${PREVIEW_SIZE}px`}
        src={getThumbnailSrc(artist.image)}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Artist Card (memoized)                                              */
/* ------------------------------------------------------------------ */

type ArtistCardProps = {
  artist: Artist;
  favorited: boolean;
  copied: boolean;
  onToggleFavorite: () => void;
  onCopyPrompt: () => void;
  onOpenLightbox: () => void;
};

const ArtistCard = memo(function ArtistCard({
  artist,
  favorited,
  copied,
  onToggleFavorite,
  onCopyPrompt,
  onOpenLightbox,
}: ArtistCardProps) {
  const [hovered, setHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [buttonRect, setButtonRect] = useState<DOMRect | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lastMoveRef = useRef(0);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const now = Date.now();
    if (now - lastMoveRef.current < MOUSEMOVE_THROTTLE) return;
    lastMoveRef.current = now;

    const rect = event.currentTarget.getBoundingClientRect();
    mouseRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    setMousePos(mouseRef.current);
    setButtonRect(rect);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setHovered(true);
    if (buttonRef.current) {
      setButtonRect(buttonRef.current.getBoundingClientRect());
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    setButtonRect(null);
  }, []);

  return (
    <article className="artistCard">
      <button
        ref={buttonRef}
        className="imageButton"
        onClick={onOpenLightbox}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        type="button"
      >
        <ArtworkImage
          artist={artist}
          alt={`${artist.chineseName} ${artist.displayName} 风格生成图`}
          className="artImage"
          height={480}
          src={getThumbnailSrc(artist.image)}
          width={480}
        />
        <span className="zoomHint">
          <ZoomIn size={17} aria-hidden="true" />
          查看
        </span>
      </button>

      {hovered && (
        <HoverZoomPreview
          artist={artist}
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          buttonRect={buttonRect}
        />
      )}

      <div className="cardBody">
        <div>
          <p className="movement">{artist.movement}</p>
          <h2>{artist.chineseName}</h2>
          <p className="latinName">{artist.displayName}</p>
        </div>
        <div className="cardActions">
          <button
            aria-label={favorited ? `取消收藏 ${artist.chineseName}` : `收藏 ${artist.chineseName}`}
            aria-pressed={favorited}
            className={favorited ? "iconButton active" : "iconButton"}
            onClick={onToggleFavorite}
            title={favorited ? "取消收藏" : "收藏"}
            type="button"
          >
            <Heart size={17} aria-hidden="true" />
          </button>
          <button
            aria-label={`复制 ${artist.chineseName} 的提示词`}
            className={copied ? "iconButton copied" : "iconButton"}
            onClick={onCopyPrompt}
            title="复制提示词"
            type="button"
          >
            {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <dl className="facts">
        <div>
          <dt>风格</dt>
          <dd>{artist.movementZh}</dd>
        </div>
        <div>
          <dt>序号</dt>
          <dd>#{artist.sourceOrder}</dd>
        </div>
        <div>
          <dt>分类</dt>
          <dd>{artist.sourceCategory}</dd>
        </div>
        <div>
          <dt>提示词</dt>
          <dd>可复制</dd>
        </div>
      </dl>
      <p className="cue">{artist.cue}</p>
    </article>
  );
});

/* ------------------------------------------------------------------ */
/*  Image preloader                                                     */
/* ------------------------------------------------------------------ */

function useImagePreload(src: string | null) {
  useEffect(() => {
    if (!src) return;
    const img = new globalThis.Image();
    img.src = src;
  }, [src]);
}

/* ------------------------------------------------------------------ */
/*  Scroll-to-top button                                                */
/* ------------------------------------------------------------------ */

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setVisible(window.scrollY > SCROLL_THRESHOLD);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="scrollTop"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      title="回到顶部"
      type="button"
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  No results placeholder                                              */
/* ------------------------------------------------------------------ */

function NoResults({ onClear }: { onClear?: () => void }) {
  return (
    <div className="noResults">
      <Search size={36} aria-hidden="true" />
      <p>未找到匹配的画家</p>
      {onClear && (
        <button className="textButton" onClick={onClear} type="button">
          清空筛选
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Lightbox with transitions                                           */
/* ------------------------------------------------------------------ */

type LightboxProps = {
  artist: Artist;
  artists: Artist[];
  index: number;
  favoriteSet: Set<string>;
  copiedId: string | null;
  onClose: () => void;
  onToggleFavorite: () => void;
  onCopyPrompt: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

function Lightbox({
  artist,
  artists,
  index,
  favoriteSet,
  copiedId,
  onClose,
  onToggleFavorite,
  onCopyPrompt,
  onPrevious,
  onNext,
}: LightboxProps) {
  const [visible, setVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setVisible(true);
    setImageLoaded(false);
  }, [artist.id]);

  useEffect(() => {
    return () => setVisible(false);
  }, []);

  // Preload adjacent images
  const prevArtist = index > 0 ? artists[index - 1] : artists[artists.length - 1];
  const nextArtist = index < artists.length - 1 ? artists[index + 1] : artists[0];
  useImagePreload(prevArtist.image);
  useImagePreload(nextArtist.image);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(onClose, 220);
  }, [onClose]);

  return (
    <section
      className={`lightbox lightboxOverlay ${visible ? "lightboxVisible" : ""}`}
      aria-label="图片查看模式"
      aria-modal="true"
      role="dialog"
    >
      <button className="lightboxBackdrop" onClick={handleClose} type="button">
        <span className="srOnly">关闭查看模式</span>
      </button>

      <div className={`lightboxFrame ${visible ? "lightboxFrameVisible" : ""}`}>
        <div className="lightboxImageWrap">
          {!imageLoaded && <div className="lightboxImageLoading" />}
          <ArtworkImage
            artist={artist}
            alt={`${artist.chineseName} ${artist.displayName} 风格大图`}
            className="lightboxImage"
            height={1254}
            onLoad={() => setImageLoaded(true)}
            priority
            width={1254}
          />
        </div>

        <aside className="lightboxMeta">
          <div>
            <p className="movement">{artist.movement}</p>
            <h2>{artist.chineseName}</h2>
            <p className="latinName">{artist.displayName}</p>
          </div>
          <dl className="facts lightboxFacts">
            <div>
              <dt>风格</dt>
              <dd>{artist.movementZh}</dd>
            </div>
            <div>
              <dt>序号</dt>
              <dd>#{artist.sourceOrder}</dd>
            </div>
            <div>
              <dt>分类</dt>
              <dd>{artist.sourceCategory}</dd>
            </div>
            <div>
              <dt>提示词</dt>
              <dd>可复制</dd>
            </div>
          </dl>
          <p>{artist.cue}</p>
          <div className="promptText">{getPrompt(artist.name)}</div>
          <div className="lightboxActions">
            <button
              className={favoriteSet.has(artist.id) ? "textButton active" : "textButton"}
              onClick={onToggleFavorite}
              type="button"
            >
              <Heart size={16} aria-hidden="true" />
              {favoriteSet.has(artist.id) ? "已收藏" : "收藏"}
            </button>
            <button className="textButton" onClick={onCopyPrompt} type="button">
              {copiedId === artist.id ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              {copiedId === artist.id ? "已复制" : "复制提示词"}
            </button>
          </div>
        </aside>

        <button className="lightboxClose" onClick={handleClose} title="关闭" type="button">
          <X size={22} aria-hidden="true" />
        </button>
        <button className="lightboxNav previous" onClick={onPrevious} title="上一张 (←)" type="button">
          <ChevronLeft size={30} aria-hidden="true" />
        </button>
        <button className="lightboxNav next" onClick={onNext} title="下一张 (→)" type="button">
          <ChevronRight size={30} aria-hidden="true" />
        </button>

        <span className="lightboxShortcutHint">← → 切换 · Esc 关闭</span>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  StyleGallery                                                        */
/* ------------------------------------------------------------------ */

export function StyleGallery({ artists, promptTemplate }: StyleGalleryProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [movement, setMovement] = useState("All");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];

    const stored = window.localStorage.getItem(favoritesKey);
    if (!stored) return [];

    try {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
    } catch {
      window.localStorage.removeItem(favoritesKey);
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  // Movement counts
  const movementCounts = useMemo(() => {
    const map = new Map<string, number>();
    map.set("All", artists.length);
    for (const artist of artists) {
      map.set(artist.movement, (map.get(artist.movement) ?? 0) + 1);
    }
    return map;
  }, [artists]);

  const filteredArtists = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();

    return artists.filter((artist) => {
      if (showFavoritesOnly && !favoriteSet.has(artist.id)) return false;

      const matchesMovement = movement === "All" || artist.movement === movement;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        artist.displayName.toLowerCase().includes(normalizedQuery) ||
        artist.chineseName.includes(debouncedQuery.trim()) ||
        artist.movement.toLowerCase().includes(normalizedQuery) ||
        artist.movementZh.includes(debouncedQuery.trim()) ||
        artist.cue.toLowerCase().includes(normalizedQuery);

      return matchesMovement && matchesQuery;
    });
  }, [artists, movement, debouncedQuery, showFavoritesOnly, favoriteSet]);

  const lightboxIndex = lightboxId === null ? -1 : filteredArtists.findIndex((artist) => artist.id === lightboxId);
  const lightboxArtist = lightboxIndex >= 0 ? filteredArtists[lightboxIndex] : null;

  useEffect(() => {
    window.localStorage.setItem(favoritesKey, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const showPrevious = useCallback(() => {
    if (lightboxIndex < 0 || filteredArtists.length === 0) return;
    const nextIndex = (lightboxIndex - 1 + filteredArtists.length) % filteredArtists.length;
    setLightboxId(filteredArtists[nextIndex].id);
  }, [filteredArtists, lightboxIndex]);

  const showNext = useCallback(() => {
    if (lightboxIndex < 0 || filteredArtists.length === 0) return;
    const nextIndex = (lightboxIndex + 1) % filteredArtists.length;
    setLightboxId(filteredArtists[nextIndex].id);
  }, [filteredArtists, lightboxIndex]);

  useEffect(() => {
    if (!lightboxArtist) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxId(null);
      if (event.key === "ArrowLeft") { event.preventDefault(); showPrevious(); }
      if (event.key === "ArrowRight") { event.preventDefault(); showNext(); }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxArtist, showNext, showPrevious]);

  function toggleFavorite(artistId: string) {
    setFavoriteIds((current) =>
      current.includes(artistId) ? current.filter((id) => id !== artistId) : [...current, artistId]
    );
  }

  async function copyPrompt(artist: Artist) {
    const prompt = getPrompt(artist.name);

    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = prompt;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.append(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
    }

    setCopiedId(artist.id);
    window.setTimeout(() => setCopiedId((current) => (current === artist.id ? null : current)), 1600);
  }

  function clearSearch() {
    setQuery("");
    setMovement("All");
    setShowFavoritesOnly(false);
  }

  const hasActiveFilters = debouncedQuery.trim() !== "" || movement !== "All" || showFavoritesOnly;

  return (
    <main className="shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="heroCopy">
          <p className="eyebrow">{siteConfig.eyebrow}</p>
          <h1 id="page-title">{siteConfig.pageTitle}</h1>
          <p className="lede">{siteConfig.lede}</p>
        </div>

        <div className="promptPanel" aria-label="统一提示词">
          <span>统一提示词</span>
          <strong>{promptTemplate}</strong>
        </div>
      </section>

      <section className="toolbar" aria-label="筛选工具">
        <label className="searchBox">
          <Search size={18} aria-hidden="true" />
          <span className="srOnly">搜索画家或流派</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索画家、中文名、风格名称"
          />
          {query.trim() && (
            <button
              className="searchClear"
              onClick={(event) => { event.stopPropagation(); setQuery(""); }}
              type="button"
              title="清空搜索"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className="movementTabs" aria-label="流派筛选">
          <SlidersHorizontal size={17} aria-hidden="true" />
          {movementFilters.map((item) => {
            const count = movementCounts.get(item.value) ?? 0;
            return (
              <button
                className={item.value === movement ? "tab active" : "tab"}
                key={item.value}
                onClick={() => setMovement(item.value)}
                type="button"
              >
                {item.label}
                <span className="tabCount">{count}</span>
              </button>
            );
          })}
          <button
            className={showFavoritesOnly ? "tab active tabFavorites" : "tab tabFavorites"}
            onClick={() => setShowFavoritesOnly((prev) => !prev)}
            type="button"
          >
            <Heart size={14} aria-hidden="true" />
            收藏
            {favoriteIds.length > 0 && (
              <span className="tabCount">{favoriteIds.length}</span>
            )}
          </button>
        </div>
      </section>

      <section className="galleryGrid" aria-label="画家风格图片列表">
        {filteredArtists.length > 0 ? (
          filteredArtists.map((artist) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              favorited={favoriteSet.has(artist.id)}
              copied={copiedId === artist.id}
              onToggleFavorite={() => toggleFavorite(artist.id)}
              onCopyPrompt={() => copyPrompt(artist)}
              onOpenLightbox={() => setLightboxId(artist.id)}
            />
          ))
        ) : (
          <NoResults onClear={hasActiveFilters ? clearSearch : undefined} />
        )}
      </section>

      {lightboxArtist && (
        <Lightbox
          artist={lightboxArtist}
          artists={filteredArtists}
          index={lightboxIndex}
          favoriteSet={favoriteSet}
          copiedId={copiedId}
          onClose={() => setLightboxId(null)}
          onToggleFavorite={() => toggleFavorite(lightboxArtist.id)}
          onCopyPrompt={() => copyPrompt(lightboxArtist)}
          onPrevious={showPrevious}
          onNext={showNext}
        />
      )}

      <ScrollToTop />
    </main>
  );
}
