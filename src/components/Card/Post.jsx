import React, { useContext, useEffect, useRef, useState } from "react";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineRetweet,
  AiOutlineBarChart,
  AiOutlineDelete,
  AiOutlinePlayCircle,
  AiOutlinePauseCircle,
} from "react-icons/ai";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { PostListData } from "../../store/post-list-store";

const FALLBACK_VIDEOS = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
];

const VideoAttachment = ({ src, poster, title }) => {
  const videoRef = useRef(null);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [streamFailed, setStreamFailed] = useState(false);
  const [simPlaying, setSimPlaying] = useState(false);
  const [simProgress, setSimProgress] = useState(18);

  const candidates = [src, ...FALLBACK_VIDEOS.filter((u) => u !== src)];
  const activeSrc = candidates[sourceIndex] || src;

  useEffect(() => {
    if (!streamFailed || !simPlaying) return;
    const timer = setInterval(() => {
      setSimProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 250);
    return () => clearInterval(timer);
  }, [streamFailed, simPlaying]);

  const handleVideoError = () => {
    if (sourceIndex + 1 < candidates.length) {
      setSourceIndex((prev) => prev + 1);
    } else {
      setStreamFailed(true);
    }
  };

  if (streamFailed) {
    return (
      <div
        className="mb-2 position-relative overflow-hidden"
        style={{
          borderRadius: "16px",
          border: "1px solid #2f3336",
          backgroundColor: "#000000",
        }}
      >
        <img
          src={poster || "https://picsum.photos/id/1018/800/450"}
          alt={title || "Video preview"}
          className="w-100 d-block object-fit-cover"
          style={{
            maxHeight: "330px",
            filter: simPlaying ? "brightness(0.92) contrast(1.06)" : "brightness(0.75)",
            transform: simPlaying ? "scale(1.03)" : "scale(1)",
            transition: "transform 0.4s ease, filter 0.3s ease",
          }}
        />

        <span
          className="position-absolute top-0 start-0 m-2 badge rounded-pill"
          style={{ backgroundColor: "rgba(0,0,0,0.75)", color: "#e7e9ea" }}
        >
          VIDEO · {simPlaying ? "Playing" : "Preview"}
        </span>

        <button
          type="button"
          onClick={() => setSimPlaying((prev) => !prev)}
          className="position-absolute top-50 start-50 translate-middle btn border-0 rounded-circle p-2 d-flex align-items-center justify-content-center"
          style={{
            backgroundColor: "rgba(29, 155, 240, 0.9)",
            color: "#ffffff",
            width: "54px",
            height: "54px",
          }}
          aria-label={simPlaying ? "Pause video" : "Play video"}
        >
          {simPlaying ? (
            <AiOutlinePauseCircle size={32} />
          ) : (
            <AiOutlinePlayCircle size={32} />
          )}
        </button>

        <div
          className="position-absolute bottom-0 start-0 end-0 px-3 py-2"
          style={{
            background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
          }}
        >
          <div
            className="w-100 rounded-pill overflow-hidden"
            style={{ height: "4px", backgroundColor: "rgba(255,255,255,0.25)" }}
          >
            <div
              style={{
                width: `${simProgress}%`,
                height: "100%",
                backgroundColor: "#1d9bf0",
                transition: "width 0.25s linear",
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mb-2 overflow-hidden"
      style={{
        borderRadius: "16px",
        border: "1px solid #2f3336",
        backgroundColor: "#000000",
      }}
    >
      <video
        ref={videoRef}
        key={activeSrc}
        src={activeSrc}
        poster={poster || undefined}
        controls
        muted
        loop
        playsInline
        preload="metadata"
        onError={handleVideoError}
        className="w-100 d-block"
        style={{ maxHeight: "330px", objectFit: "cover" }}
      />
    </div>
  );
};

const Post = ({ post, onTagClick }) => {
  const { deletePost, likePost, repostPost, bookmarkPost } =
    useContext(PostListData);

  const displayName = post.authorName || post.userId || "User";
  const initial = (displayName[0] || "U").toUpperCase();

  return (
    <article
      className="px-3 py-3"
      style={{
        borderBottom: "1px solid #2f3336",
        transition: "background-color 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.025)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      <div className="d-flex gap-3">
        {post.avatar ? (
          <img
            src={post.avatar}
            alt={displayName}
            width="40"
            height="40"
            className="rounded-circle flex-shrink-0 object-fit-cover"
            style={{ backgroundColor: "#16181c" }}
          />
        ) : (
          <div
            className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
            style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#2f3336",
              fontSize: "0.95rem",
            }}
          >
            {initial}
          </div>
        )}

        <div className="flex-grow-1 min-w-0">
          <div className="d-flex align-items-center justify-content-between gap-2">
            <div className="d-flex flex-wrap align-items-center gap-1 text-truncate">
              <span className="fw-bold" style={{ color: "#e7e9ea", fontSize: "0.95rem" }}>
                {displayName}
              </span>
              <span style={{ color: "#71767b", fontSize: "0.88rem" }}>
                @{post.userId}
              </span>
              <span style={{ color: "#71767b", fontSize: "0.88rem" }}>
                · {post.createdAt || "1h"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => deletePost(post.id)}
              className="btn btn-sm p-1 border-0 rounded-circle"
              style={{ color: "#71767b" }}
              title="Delete post"
              aria-label="Delete post"
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#f4212e";
                e.currentTarget.style.backgroundColor = "rgba(244, 33, 46, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#71767b";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <AiOutlineDelete size={16} />
            </button>
          </div>

          {post.title && (
            <div
              className="fw-semibold mt-1"
              style={{ color: "#e7e9ea", fontSize: "0.98rem" }}
            >
              {post.title}
            </div>
          )}

          <p
            className="mt-1 mb-2"
            style={{
              color: "#e7e9ea",
              fontSize: "0.94rem",
              lineHeight: "1.42",
              wordBreak: "break-word",
            }}
          >
            {post.body}
          </p>

          {post.mediaType === "image" && post.mediaUrl && (
            <div
              className="mb-2 overflow-hidden"
              style={{
                borderRadius: "16px",
                border: "1px solid #2f3336",
                backgroundColor: "#16181c",
              }}
            >
              <img
                src={post.mediaUrl}
                alt={post.title || "Post media"}
                loading="lazy"
                className="w-100 d-block object-fit-cover"
                style={{ maxHeight: "320px" }}
              />
            </div>
          )}

          {post.mediaType === "video" && post.mediaUrl && (
            <VideoAttachment
              src={post.mediaUrl}
              poster={post.mediaPoster}
              title={post.title}
            />
          )}

          {Array.isArray(post.tags) && post.tags.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mb-2">
              {post.tags.map((tag, idx) => (
                <span
                  key={`${tag}-${idx}`}
                  onClick={() => onTagClick && onTagClick(tag)}
                  style={{
                    color: "#1d9bf0",
                    fontSize: "0.88rem",
                    cursor: onTagClick ? "pointer" : "default",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div
            className="d-flex align-items-center justify-content-between pt-1"
            style={{ maxWidth: "440px", color: "#71767b", fontSize: "0.84rem" }}
          >
            <button
              type="button"
              onClick={() => repostPost(post.id)}
              className="btn btn-sm p-0 border-0 d-inline-flex align-items-center gap-1"
              style={{
                color: post.reposted ? "#00ba7c" : "#71767b",
              }}
              title="Repost"
            >
              <AiOutlineRetweet size={17} />
              <span>{post.reposts ?? 0}</span>
            </button>

            <button
              type="button"
              onClick={() => likePost(post.id)}
              className="btn btn-sm p-0 border-0 d-inline-flex align-items-center gap-1"
              style={{
                color: post.liked ? "#f91880" : "#71767b",
              }}
              title="Like"
            >
              {post.liked ? (
                <AiFillHeart size={17} style={{ color: "#f91880" }} />
              ) : (
                <AiOutlineHeart size={17} />
              )}
              <span>{post.reactions ?? 0}</span>
            </button>

            <span
              className="d-inline-flex align-items-center gap-1"
              title="Views"
            >
              <AiOutlineBarChart size={17} />
              <span>{post.views ?? 120}</span>
            </span>

            <button
              type="button"
              onClick={() => bookmarkPost(post.id)}
              className="btn btn-sm p-0 border-0 d-inline-flex align-items-center"
              style={{
                color: post.bookmarked ? "#1d9bf0" : "#71767b",
              }}
              title={post.bookmarked ? "Remove bookmark" : "Bookmark"}
            >
              {post.bookmarked ? (
                <BsBookmarkFill size={15} style={{ color: "#1d9bf0" }} />
              ) : (
                <BsBookmark size={15} />
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default Post;