import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import VideoImageLink from './VideoImageLink.tsx'


// Component

        function InsightSwiper() {
            return (
                <div role="list" className="swiper-wrapper w-dyn-items">
                    <InsightItem
                        poster="https://drive.google.com/thumbnail?id=1BK2XeNOnmUATCwU3xuevVuOVKijlrYLZ&sz=w1280"
                        imageId="38"
                        title="REEBOK INDIA — BRAND CAMPAIGN"
                        videoSrc="https://drive.usercontent.google.com/download?id=1BK2XeNOnmUATCwU3xuevVuOVKijlrYLZ&export=download&confirm=t"
                    />
                    <InsightItem
                        poster="images/5303eac8-5f0c-4993-81d0-73f502800c69.jpg"
                        imageId="39"
                        title="MADHURI OIL — “GHAR KA SWAAD” DIWALI FILM"
                        videoSrc="/assets/video-optimized/madhuri-oil-diwali.mp4"
                    />
                    <InsightItem
                        poster="images/293ec0cb-9ac8-438a-9d35-415dfcc63e84.jpg"
                        imageId="40"
                        title="NEELAM FORESTERIA — RESORT FILM, PACHMARHI"
                    />
                    <InsightItem
                        poster="images/0f5bf38e-7e6f-4a81-bb94-30d46a96f7df.jpg"
                        imageId="41"
                        title="KAASHI — FABRIC SENSORY REEL SERIES"
                    />
                    <InsightItem
                        poster="images/e017eebb-630d-4573-85f4-b688e25c8601.jpg"
                        imageId="42"
                        title="OVA — LIFESTYLE AD CAMPAIGN"
                        videoSrc="/assets/WhatsApp%20Video%202026-11-26%20at%208.47.11%20PM.mp4"
                    />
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
        }: {
            poster: string;
            imageId: string;
            title: string;
            embedUrl?: string;
            videoSrc?: string;
        }) {
            const [isPlaying, setIsPlaying] = React.useState(false);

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
                        {embedUrl ? (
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
                                autoPlay={Boolean(videoSrc)}
                                playsInline
                                loop
                                muted
                                preload={videoSrc ? "auto" : "metadata"}
                                poster={poster}
                                className="u-video"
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
