import React from 'react';
import styles from './styles.module.css';

type VideoProvider = 'youtube' | 'vimeo' | 'custom';

interface VideoEmbedProps {
  src: string;
  title: string;
  provider?: VideoProvider;
  aspectRatio?: '16:9' | '4:3' | '1:1';
}

function getEmbedUrl(src: string, provider: VideoProvider): string {
  if (provider === 'youtube') {
    // Handle various YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/,
      /youtube\.com\/embed\/([\w-]+)/,
    ];

    for (const pattern of patterns) {
      const match = src.match(pattern);
      if (match) {
        return `https://www.youtube.com/embed/${match[1]}`;
      }
    }
  }

  if (provider === 'vimeo') {
    const match = src.match(/vimeo\.com\/(\d+)/);
    if (match) {
      return `https://player.vimeo.com/video/${match[1]}`;
    }
  }

  return src;
}

function getAspectRatioClass(aspectRatio: string): string {
  switch (aspectRatio) {
    case '4:3':
      return styles.aspect43;
    case '1:1':
      return styles.aspect11;
    default:
      return styles.aspect169;
  }
}

export default function VideoEmbed({
  src,
  title,
  provider = 'youtube',
  aspectRatio = '16:9',
}: VideoEmbedProps): JSX.Element {
  const embedUrl = getEmbedUrl(src, provider);
  const aspectClass = getAspectRatioClass(aspectRatio);

  return (
    <div className={`${styles.container} ${aspectClass}`}>
      <iframe
        className={styles.video}
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
