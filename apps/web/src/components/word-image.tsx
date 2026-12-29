'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { api } from '../lib/api';

export function WordImage({
  imageKey,
  alt,
  className = 'wordbook-image',
  fallback = null,
}: {
  imageKey: string | null;
  alt: string;
  className?: string;
  /** Shown when the word has no usable image. */
  fallback?: ReactNode;
}) {
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  const uploaded = imageKey?.startsWith('uploads/');

  useEffect(() => {
    let active = true;
    setUrl('');
    setFailed(false);
    if (imageKey?.startsWith('uploads/'))
      api<{ url: string }>(`/media?key=${encodeURIComponent(imageKey)}`)
        .then((value) => {
          if (!active) return;
          if (/^https?:\/\//.test(value.url)) setUrl(value.url);
          else setFailed(true);
        })
        .catch(() => {
          if (active) setFailed(true);
        });
    return () => {
      active = false;
    };
  }, [imageKey]);

  if (!uploaded || failed) return fallback;
  if (!url) return null;
  return (
    <img
      className={className}
      src={url}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}
