import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import VideoImageLink from './VideoImageLink.tsx'


// Google Drive files are listed in the same order as the carousel slides.
// Each file must be shared with "Anyone with the link" for visitors to play it.
const DRIVE_VIDEO_IDS = [
    '1iK0UPyHgYZVTZ0SX6oIUc0ScsCd_UCO7',
    '1TRS6w4Av5wpECF0cG1x4YR8_sKU9E0-y',
    '1rv5qoTvVSZeh4nsMhTlMf_ocTZWDdIQp',
    '1zExsetyLOcALIusPZJujr2G7tmwNjb1D',
    '1QXI_0V0uv1nIAGtxEHPLkEk7JaEjBzrv',
    '1YIE_FOFmU9MFrbgZ82J0mxgAunWapu6N',
] as const;

const driveVideoUrl = (id: string) => `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
const drivePosterUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w1280`;
const INSIGHT_TITLES = [
    'REEBOK INDIA — BRAND CAMPAIGN',
    'MADHURI OIL — “GHAR KA SWAAD” DIWALI FILM',
    'NEELAM FORESTERIA — RESORT FILM, PACHMARHI',
    'KAASHI — FABRIC SENSORY REEL SERIES',
    'OVA — LIFESTYLE AD CAMPAIGN',
    'SKYP ORIGINAL — FILM 06',
] as const;

// Component

        function InsightSwiper() {
            return (
                <div role="list" className="swiper-wrapper w-dyn-items">
                    {DRIVE_VIDEO_IDS.map((id, index) => (
                        <InsightItem
                            key={id}
                            poster={drivePosterUrl(id)}
                            imageId={String(38 + (index % 5))}
                            title={INSIGHT_TITLES[index]}
                            videoSrc={driveVideoUrl(id)}
                            driveId={id}
                        />
                    ))}
                </div>
            );
        }
    

// Subcomponents

        function InsightItem({
            poster,
            imageId,
            title,
            embedUrl,
            videoSrc,
            driveId,
        }: {
            poster: string;
            imageId: string;
            title: string;
            embedUrl?: string;
            videoSrc?: string;
            driveId?: string;
        }) {
            const [isPlaying, setIsPlaying] = React.useState(false);
            const [useDrivePreview, setUseDrivePreview] = React.useState(false);

            return (
                <div
                    data-stroke="corner-hover"
                    role="listitem"
                    className="insight_item w-dyn-item"
                >
                    <div
                        data-stroke="visual"
                        className="insight_visual_wrap"
                        style={{ position: "relative" }}
                    >
                        {useDrivePreview && driveId ? (
                            <iframe
                                src={`https://drive.google.com/file/d/${driveId}/preview?autoplay=1&mute=1`}
                                title={title}
                                allow="autoplay; fullscreen"
                                allowFullScreen
                                className="u-video insight_drive_preview"
                            />
                        ) : embedUrl ? (
                            isPlaying ? (
                                <div style={{ width: "100%", height: "100%", position: "relative" }}>
                                    <iframe
                                        src={embedUrl}
                                        width="100%"
                                        height="100%"
                                        allow="autoplay; fullscreen"
                                        allowFullScreen
                                        className="border-0"
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            height: "100%",
                                            border: "none",
                                        }}
                                        title={title}
                                    />
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    aria-label={`Play ${title}`}
                                    onClick={(e) => {
                                        const item = e.currentTarget.closest('.insight_item');
                                        if (!item || item.classList.contains('is-active')) {
                                            setIsPlaying(true);
                                        }
                                    }}
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        height: "100%",
                                        padding: 0,
                                        border: "none",
                                        background: "#000",
                                        cursor: "pointer",
                                        display: "block",
                                    }}
                                >
                                    <img
                                        src={poster}
                                        alt={title}
                                        onError={(e) => {
                                            if (!e.currentTarget.dataset.fallbackApplied) {
                                                e.currentTarget.dataset.fallbackApplied = "1";
                                                e.currentTarget.src = "images/5303eac8-5f0c-4993-81d0-73f502800c69.jpg";
                                            }
                                        }}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            display: "block",
                                        }}
                                    />
                                    <span
                                        aria-hidden="true"
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            background: "rgba(0, 0, 0, 0.22)",
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: "56px",
                                                height: "56px",
                                                borderRadius: "9999px",
                                                background: "rgba(18, 18, 18, 0.78)",
                                                border: "1px solid rgba(255, 255, 255, 0.35)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                backdropFilter: "blur(4px)",
                                            }}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff" style={{ marginLeft: "2px" }}>
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </span>
                                    </span>
                                </button>
                            )
                        ) : (
                            <video
                                src={videoSrc}
                                playsInline
                                loop
                                muted
                                preload="auto"
                                poster={poster}
                                className="u-video"
                                onError={() => setUseDrivePreview(true)}
                            >
                            </video>
                        )}

                        <VideoImageLink imageId={imageId} />
                    </div>

                    <div className="tag_wrap">
                        <div className="tag_layout">
                            <div className="tag_text u-text-style-main">
                                [
                            </div>
                            <div className="tag_text u-text-style-small">
                                {title}
                            </div>
                            <div className="tag_text u-text-style-main">
                                ]
                            </div>
                        </div>
                    </div>

                    <div className="insight_line_wrap">
                        <div className="insight_line_vertical is-left">
                        </div>
                        <div className="insight_line_vertical is-right">
                        </div>
                    </div>

                    <div className="insight_corner_wrap">
                        <div
                            data-stroke="corner"
                            className="g_corner_wrap"
                        >
                            <InsightCorner variant="" />
                            <InsightCorner variant="w-variant-184d5821-e27e-4abc-3885-0c4d5f7ac467" />
                            <InsightCorner variant="w-variant-63d23aba-50cc-94f6-ccbc-3a304f1f9855" />
                            <InsightCorner variant="w-variant-dc7e8987-a344-b981-5809-84a480bbcb55" />
                        </div>
                    </div>
                </div>
            );
        }

        function InsightCorner({
            variant
        }: {
            variant: string;
        }) {
            const itemClassName = variant
                ? `g_corner_item ${variant}`
                : "g_corner_item";

            const elementClassName = variant
                ? `g_corner_el ${variant}`
                : "g_corner_el";

            return (
                <div
                    style={{
                        "--corner-size": "var(--corner--large)"
                    } as React.CSSProperties}
                    className={itemClassName}
                >
                    <div className={elementClassName}>
                    </div>
                </div>
            );
        }
    

export default InsightSwiper
