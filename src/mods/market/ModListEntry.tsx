import React, { useEffect, useRef, useState } from 'react';
import { CheckSquare, ExternalLink, FlaskConical, Square } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ModMarketProgress } from '../types';
import { modSettingsRowId } from '../useModsStore';
import { SignatureBadge, StatusIcon } from '../manager/ModSignatureMarks';
import type { ModViewItem } from './marketModel';

// src/mods/market/ModListEntry.tsx
// One line of the mods list: a square icon, the name and version, one line of description, the author,
// a few marks, and at its end the one action that fits (passed in by the sidebar).

const AVATAR_HUES = [12, 38, 64, 150, 188, 212, 248, 286, 322];

const hueOf = (id: string) => {
    let hash = 0;
    for (let index = 0; index < id.length; index += 1) hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
    return AVATAR_HUES[hash % AVATAR_HUES.length];
};

/*
 * The mod's picture, cut to a square from the middle; a letter on a colour of its id without one.
 * 目录里的封面是 124 张全尺寸 JPEG（多为 1280x720，解码后单张约 3.7MB）。侧栏默认把所有分类展开、
 * 一次渲染全部行，若每行都立刻解码一张大图，安卓 WebView 渲染进程会被撑爆直接黑屏重载。所以每一行的
 * 封面只在它滚动接近视口时才加载并异步解码——同屏解码十几张小图，而不是一次性解码上百张大图。
 * `eager` 供始终可见的详情页头像使用，直接加载。
 */
export const ModIcon: React.FC<{ item: ModViewItem; size: number; eager?: boolean }> = ({ item, size, eager = false }) => {
    const preview = item.market?.preview?.url ?? null;
    const style: React.CSSProperties = { width: size, height: size, borderRadius: Math.round(size / 4.5) };
    const ref = useRef<HTMLSpanElement>(null);
    const [shown, setShown] = useState(() => eager || !preview);
    useEffect(() => {
        if (shown || !preview) return;
        const element = ref.current;
        if (!element) return;
        if (typeof IntersectionObserver === 'undefined') {
            setShown(true);
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                setShown(true);
                observer.disconnect();
            }
        }, { rootMargin: '200px' });
        observer.observe(element);
        return () => observer.disconnect();
    }, [shown, preview]);
    const hue = hueOf(item.id);
    const letter = (item.name.trim().charAt(0) || item.id.charAt(0) || '?').toUpperCase();
    return (
        <span
            ref={ref}
            aria-hidden
            className="relative block shrink-0 overflow-hidden bg-[var(--st-fill)]"
            style={shown && preview
                ? style
                : { ...style, background: `linear-gradient(135deg, hsl(${hue} 52% 52%), hsl(${(hue + 36) % 360} 48% 40%))` }}
        >
            {shown && preview ? (
                <img src={preview} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            ) : (
                <span className="flex h-full w-full items-center justify-center font-semibold text-white" style={{ fontSize: Math.round(size * 0.46) }}>
                    {letter}
                </span>
            )}
        </span>
    );
};

export const Mark: React.FC<{ children: React.ReactNode; tone?: 'beta' | 'warn' | 'plain' }> = ({ children, tone = 'plain' }) => {
    const toneClass = tone === 'beta'
        ? 'border-violet-400/40 text-violet-500'
        : tone === 'warn'
            ? 'border-[color:var(--st-warn)]/50 text-[color:var(--st-warn)]'
            : 'border-[var(--st-line2)] text-[color:var(--st-t2)]';
    return <span className={`shrink-0 whitespace-nowrap rounded-full border px-1.5 py-px text-[10px] leading-[14px] ${toneClass}`}>{children}</span>;
};

type ModListEntryProps = {
    item: ModViewItem;
    active: boolean;
    selectionMode: boolean;
    checked: boolean;
    progress: ModMarketProgress | null;
    isDaylight: boolean;
    action: React.ReactNode;
    onOpen: () => void;
    onToggleChecked: () => void;
};

export const ModListEntry: React.FC<ModListEntryProps> = ({
    item, active, selectionMode, checked, progress, isDaylight, action, onOpen, onToggleChecked,
}) => {
    const { t } = useTranslation();
    const mod = item.installed;
    const canCheck = selectionMode && Boolean(mod);
    const activate = () => (canCheck ? onToggleChecked() : onOpen());
    const busy = progress && progress.phase !== 'error' && progress.phase !== 'done';
    const share = busy && progress.phase === 'download' && progress.total ? (progress.received ?? 0) / progress.total : null;

    return (
        <div
            role="button"
            tabIndex={0}
            aria-current={active ? 'true' : undefined}
            data-settings-row={item.kind === 'mod' ? modSettingsRowId(item.id) : undefined}
            data-mod-entry={item.key}
            onClick={activate}
            onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    activate();
                }
            }}
            className={`group relative flex cursor-pointer select-none items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                active ? 'bg-[var(--st-fill2)]' : 'hover:bg-[var(--st-fill)]'
            }`}
        >
            {canCheck ? (
                <span className={`shrink-0 ${checked ? 'text-[color:var(--st-t1)]' : 'text-[color:var(--st-t3)]'}`}>
                    {checked ? <CheckSquare size={15} /> : <Square size={15} />}
                </span>
            ) : null}
            <span className="relative shrink-0">
                <ModIcon item={item} size={38} />
                {mod ? (
                    <span className="absolute -bottom-1 -right-1 rounded-full bg-[var(--st-card)] p-px">
                        <StatusIcon status={mod.status} error={mod.error === 'host-range-expired' ? 'community-off' : mod.error} isDaylight={isDaylight} />
                    </span>
                ) : null}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate text-[13px] font-medium text-[color:var(--st-t1)]">{item.name}</span>
                    {mod ? <SignatureBadge mod={mod} isDaylight={isDaylight} /> : item.beta ? (
                        <span title={t('mods.signatureBeta')} className={`shrink-0 ${isDaylight ? 'text-violet-600' : 'text-violet-300'}`}><FlaskConical size={13} /></span>
                    ) : null}
                    {item.version ? <span className="shrink-0 text-[11px] text-[color:var(--st-t3)]">v{item.version}</span> : null}
                </span>
                {item.description ? (
                    <span className="truncate text-[11.5px] leading-[17px] text-[color:var(--st-t2)]">{item.description}</span>
                ) : null}
                <span className="flex min-w-0 items-center gap-1.5 pt-0.5">
                    {item.author ? <span className="truncate text-[11px] text-[color:var(--st-t3)]">{item.author}</span> : null}
                    {item.kind === 'awesome' ? <Mark><ExternalLink size={9} className="-mt-px mr-0.5 inline" />{t('mods.view.markExternal')}</Mark> : null}
                    {item.beta && !mod ? <Mark tone="beta">{t('mods.signatureBeta')}</Mark> : null}
                    {item.source ? <Mark>{t('mods.kindSource')}</Mark> : null}
                    {item.builtin ? <Mark>{t('mods.signatureBuiltin')}</Mark> : null}
                    {mod?.rangeOverridden ? <Mark tone="warn">{t('mods.view.markForced')}</Mark> : null}
                    {item.rangeExpired ? <Mark tone="warn">{t('mods.view.markExpired')}</Mark> : null}
                    {mod?.error === 'community-off' ? <Mark>{t('mods.communityOffMark')}</Mark> : null}
                </span>
                {busy ? (
                    <span className="mt-1 block h-[3px] w-full overflow-hidden rounded-full bg-[var(--st-track)]">
                        <span
                            className={`block h-full rounded-full bg-[var(--st-accent)] ${share === null ? 'w-1/3 animate-pulse' : ''}`}
                            style={share === null ? undefined : { width: `${Math.round(Math.min(1, share) * 100)}%` }}
                        />
                    </span>
                ) : null}
            </span>
            {selectionMode ? null : <span className="shrink-0" onClick={(event) => event.stopPropagation()}>{action}</span>}
        </div>
    );
};

export default ModListEntry;
