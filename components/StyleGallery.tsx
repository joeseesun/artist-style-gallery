"use client";

import Image from "next/image";
import { Check, ChevronLeft, ChevronRight, Copy, Heart, Search, SlidersHorizontal, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Artist } from "@/data/artists";
import { getPrompt, movementFilters, siteConfig } from "@/data/artists";

type StyleGalleryProps = {
  artists: Artist[];
  promptTemplate: string;
};

const favoritesKey = "qiaomu-artist-style:favorites";

type ArtworkImageProps = {
  artist: Artist;
  alt: string;
  className: string;
  height: number;
  src?: string;
  priority?: boolean;
  width: number;
};

function getThumbnailSrc(src: string) {
  return src.replace("/generated/", "/generated/thumbs/");
}

function ArtworkImage({ artist, alt, className, height, priority = false, src = artist.image, width }: ArtworkImageProps) {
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
      priority={priority}
      fetchPriority={priority ? "high" : "low"}
      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
      src={src}
      width={width}
    />
  );
}

export function StyleGallery({ artists, promptTemplate }: StyleGalleryProps) {
  const [query, setQuery] = useState("");
  const [movement, setMovement] = useState("All");
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const stored = window.localStorage.getItem(favoritesKey);
    if (!stored) {
      return [];
    }

    try {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
    } catch {
      window.localStorage.removeItem(favoritesKey);
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const filteredArtists = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return artists.filter((artist) => {
      const matchesMovement = movement === "All" || artist.movement === movement;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        artist.displayName.toLowerCase().includes(normalizedQuery) ||
        artist.chineseName.includes(query.trim()) ||
        artist.movement.toLowerCase().includes(normalizedQuery) ||
        artist.movementZh.includes(query.trim()) ||
        artist.cue.toLowerCase().includes(normalizedQuery);

      return matchesMovement && matchesQuery;
    });
  }, [artists, movement, query]);

  const lightboxIndex = lightboxId === null ? -1 : filteredArtists.findIndex((artist) => artist.id === lightboxId);
  const lightboxArtist = lightboxIndex >= 0 ? filteredArtists[lightboxIndex] : null;

  useEffect(() => {
    window.localStorage.setItem(favoritesKey, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const showPrevious = useCallback(() => {
    if (lightboxIndex < 0 || filteredArtists.length === 0) {
      return;
    }

    const nextIndex = (lightboxIndex - 1 + filteredArtists.length) % filteredArtists.length;
    setLightboxId(filteredArtists[nextIndex].id);
  }, [filteredArtists, lightboxIndex]);

  const showNext = useCallback(() => {
    if (lightboxIndex < 0 || filteredArtists.length === 0) {
      return;
    }

    const nextIndex = (lightboxIndex + 1) % filteredArtists.length;
    setLightboxId(filteredArtists[nextIndex].id);
  }, [filteredArtists, lightboxIndex]);

  useEffect(() => {
    if (!lightboxArtist) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxId(null);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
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
        </label>

        <div className="movementTabs" aria-label="流派筛选">
          <SlidersHorizontal size={17} aria-hidden="true" />
          {movementFilters.map((item) => (
            <button
              className={item.value === movement ? "tab active" : "tab"}
              key={item.value}
              onClick={() => setMovement(item.value)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="galleryGrid" aria-label="画家风格图片列表">
        {filteredArtists.map((artist) => {
          const favorited = favoriteSet.has(artist.id);
          const copied = copiedId === artist.id;

          return (
            <article className="artistCard" key={artist.id}>
              <button className="imageButton" onClick={() => setLightboxId(artist.id)} type="button">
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
                    onClick={() => toggleFavorite(artist.id)}
                    title={favorited ? "取消收藏" : "收藏"}
                    type="button"
                  >
                    <Heart size={17} aria-hidden="true" />
                  </button>
                  <button
                    aria-label={`复制 ${artist.chineseName} 的提示词`}
                    className={copied ? "iconButton copied" : "iconButton"}
                    onClick={() => copyPrompt(artist)}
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
        })}
      </section>

      {lightboxArtist ? (
        <section className="lightbox" aria-label="图片查看模式" aria-modal="true" role="dialog">
          <button className="lightboxBackdrop" onClick={() => setLightboxId(null)} type="button">
            <span className="srOnly">关闭查看模式</span>
          </button>

          <div className="lightboxFrame">
            <div className="lightboxImageWrap">
              <ArtworkImage
                artist={lightboxArtist}
                alt={`${lightboxArtist.chineseName} ${lightboxArtist.displayName} 风格大图`}
                className="lightboxImage"
                height={1254}
                priority
                width={1254}
              />
            </div>

            <aside className="lightboxMeta">
              <div>
                <p className="movement">{lightboxArtist.movement}</p>
                <h2>{lightboxArtist.chineseName}</h2>
                <p className="latinName">{lightboxArtist.displayName}</p>
              </div>
              <dl className="facts lightboxFacts">
                <div>
                  <dt>风格</dt>
                  <dd>{lightboxArtist.movementZh}</dd>
                </div>
                <div>
                  <dt>序号</dt>
                  <dd>#{lightboxArtist.sourceOrder}</dd>
                </div>
                <div>
                  <dt>分类</dt>
                  <dd>{lightboxArtist.sourceCategory}</dd>
                </div>
                <div>
                  <dt>提示词</dt>
                  <dd>可复制</dd>
                </div>
              </dl>
              <p>{lightboxArtist.cue}</p>
              <div className="promptText">{getPrompt(lightboxArtist.name)}</div>
              <div className="lightboxActions">
                <button
                  className={favoriteSet.has(lightboxArtist.id) ? "textButton active" : "textButton"}
                  onClick={() => toggleFavorite(lightboxArtist.id)}
                  type="button"
                >
                  <Heart size={16} aria-hidden="true" />
                  {favoriteSet.has(lightboxArtist.id) ? "已收藏" : "收藏"}
                </button>
                <button className="textButton" onClick={() => copyPrompt(lightboxArtist)} type="button">
                  {copiedId === lightboxArtist.id ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Copy size={16} aria-hidden="true" />
                  )}
                  {copiedId === lightboxArtist.id ? "已复制" : "复制提示词"}
                </button>
              </div>
            </aside>

            <button className="lightboxClose" onClick={() => setLightboxId(null)} title="关闭" type="button">
              <X size={22} aria-hidden="true" />
            </button>
            <button className="lightboxNav previous" onClick={showPrevious} title="上一张" type="button">
              <ChevronLeft size={30} aria-hidden="true" />
            </button>
            <button className="lightboxNav next" onClick={showNext} title="下一张" type="button">
              <ChevronRight size={30} aria-hidden="true" />
            </button>
          </div>
        </section>
      ) : null}
    </main>
  );
}
