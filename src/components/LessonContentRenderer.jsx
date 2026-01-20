import React from "react";


function safeParseJson(content) {
    try {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) return parsed;
        if (parsed && Array.isArray(parsed.blocks)) return parsed.blocks;
        return null;
    } catch {
        return null;
    }
}

function normalizeBlocks(rawBlocks) {
    return rawBlocks
        .map((b) => {
            const type = String(b?.type ?? "").toLowerCase().trim();
            const value = typeof b?.value === "string" ? b.value : null;

            if (type === "text") return { type: "text", text: b?.text ?? value ?? "" };
            if (type === "image") return { type: "image", url: b?.url ?? value ?? "", alt: b?.alt ?? "" };

            if (type === "video url") {
                return { type: "youtube", url: b?.url ?? value ?? "" };
            }
            if (type === "sound url") {
                return { type: "soundcloud", url: b?.url ?? value ?? "" };
            }

            return { type: "unknown", raw: b };
        })
        .filter(Boolean);
}

function extractYouTubeId(rawUrl) {
    try {
        const u = new URL(rawUrl);
        const host = u.hostname.replace(/^www\./, "");

        if (host === "youtu.be") return u.pathname.split("/").filter(Boolean)[0] || null;

        if (host.endsWith("youtube.com")) {
            if (u.pathname === "/watch") return u.searchParams.get("v");
            const parts = u.pathname.split("/").filter(Boolean);
            if ((parts[0] === "embed" || parts[0] === "shorts") && parts[1]) return parts[1];
        }
        return null;
    } catch {
        return null;
    }
}

function isSoundCloudUrl(rawUrl) {
    try {
        const u = new URL(rawUrl);
        const host = u.hostname.replace(/^www\./, "");
        return (
            u.protocol === "https:" &&
            (host === "soundcloud.com" || host.endsWith(".soundcloud.com") || host === "on.soundcloud.com")
        );
    } catch {
        return false;
    }
}

// Checks now also for .png and .gif
function isJpgUrl(rawUrl) {
    try {
        const u = new URL(rawUrl);
        if (u.protocol !== "https:") return false;
        const p = u.pathname.toLowerCase();
        return p.endsWith(".jpg") || p.endsWith(".jpeg") || p.endsWith(".png") || p.endsWith(".gif");
    } catch {
        return false;
    }
}

function soundCloudEmbedSrc(trackUrl) {
    return (
        "https://w.soundcloud.com/player/?url=" +
        encodeURIComponent(trackUrl) +
        "&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false"
    );
}

export default function LessonContentRenderer({ lessonContent }) {
    if (!lessonContent) return null;

    const parsed = safeParseJson(lessonContent);
    const blocks = parsed ? normalizeBlocks(parsed) : [{ type: "text", text: lessonContent }];

    return (
        <div style={{ display: "grid", gap: 12 }}>
            {blocks.map((b, idx) => {
                if (b.type === "text") {
                    return (
                        <p key={idx} className="mb-0" style={{ whiteSpace: "pre-wrap" }}>
                            {b.text}
                        </p>
                    );
                }

                if (b.type === "youtube") {
                    const id = extractYouTubeId(b.url);
                    if (!id) return <div key={idx} className="alert alert-warning mb-0">Invalid YouTube link.</div>;

                    return (
                        <div key={idx} style={{ position: "relative", paddingTop: "56.25%" }}>
                            <iframe
                                title={`YouTube-${id}`}
                                src={`https://www.youtube-nocookie.com/embed/${id}`}
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    border: 0,
                                    borderRadius: 8,
                                }}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    );
                }

                if (b.type === "soundcloud") {
                    if (!isSoundCloudUrl(b.url)) {
                        return <div key={idx} className="alert alert-warning mb-0">Invalid SoundCloud link.</div>;
                    }
                    return (
                        <iframe
                            key={idx}
                            title={`SoundCloud-${idx}`}
                            width="100%"
                            height="166"
                            scrolling="no"
                            frameBorder="no"
                            allow="autoplay"
                            src={soundCloudEmbedSrc(b.url)}
                            style={{ borderRadius: 8 }}
                        />
                    );
                }

                if (b.type === "image") {
                    if (!isJpgUrl(b.url)) {
                        return (
                            <div key={idx} className="alert alert-warning mb-0">
                                Invalid image link (must be https and end in .jpg/.jpeg/.png/.gif).
                            </div>
                        );
                    }
                    return (
                        <img
                            key={idx}
                            src={b.url}
                            alt={b.alt || ""}
                            loading="lazy"
                            style={{ maxWidth: "100%", borderRadius: 8 }}
                        />
                    );
                }

                return (
                    <pre key={idx} className="mb-0" style={{ whiteSpace: "pre-wrap" }}>
                        {JSON.stringify(b.raw ?? b, null, 2)}
                    </pre>
                );
            })}
        </div>
    );
}