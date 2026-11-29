import type { SongResult } from '../../../types';
import { getSongCoverUrl } from '../../../services/onlineMusic/songMetadata';
import { toSafeRemoteUrl } from '../../../utils/appPlaybackHelpers';
import { resolveModMediaCoverUrl } from '../../../utils/coverUrl';

// src/components/app/playback/createCoverUrlResolver.ts

// Resolves the effective cover URL by preferring the cached cover over remote metadata.
export const createCoverUrlResolver = (
    cachedCoverUrl: string | null,
    currentSong: SongResult | null,
) => {
    return () => {
        if (cachedCoverUrl) return cachedCoverUrl;
        const url = resolveModMediaCoverUrl(getSongCoverUrl(currentSong) || null);
        return toSafeRemoteUrl(url) || null;
    };
};
