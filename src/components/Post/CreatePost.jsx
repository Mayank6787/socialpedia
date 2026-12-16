import React, { useContext, useState } from "react";
import {
  AiOutlineTag,
  AiOutlineUser,
  AiOutlinePicture,
  AiOutlineVideoCamera,
  AiOutlineClose,
} from "react-icons/ai";
import { PostListData } from "../../store/post-list-store";

const MAX_CHARS = 280;

function CreatePost({ onSuccess, placeholder = "What's happening?" }) {
  const { addPost } = useContext(PostListData);

  const [authorName, setAuthorName] = useState("Mayank Singh");
  const [userId, setUserId] = useState("mayank_dev");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [mediaType, setMediaType] = useState("none");
  const [mediaUrl, setMediaUrl] = useState("");
  const [showMeta, setShowMeta] = useState(false);
  const [error, setError] = useState("");

  const remaining = MAX_CHARS - body.length;

  const handleAttachRandomImage = () => {
    const randomId = Math.floor(Math.random() * 200) + 10;
    setMediaType("image");
    setMediaUrl(`https://picsum.photos/id/${randomId}/800/450`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!body.trim()) {
      setError("Write something before posting.");
      return;
    }

    const parsedTags = [
      ...new Set(
        tagsInput
          .trim()
          .split(/[\s,]+/)
          .map((t) => t.replace(/^#/, "").toLowerCase())
          .filter(Boolean)
      ),
    ];

    const finalTitle =
      title.trim() ||
      body.trim().slice(0, 48) + (body.trim().length > 48 ? "..." : "");

    const detectedType =
      mediaType === "video" || /\.(mp4|webm|ogg)(\?.*)?$/i.test(mediaUrl)
        ? "video"
        : mediaUrl.trim()
        ? "image"
        : "none";

    addPost(authorName, userId, finalTitle, body, parsedTags, mediaUrl, detectedType);

    setTitle("");
    setBody("");
    setTagsInput("");
    setMediaUrl("");
    setMediaType("none");
    setError("");
    if (onSuccess) onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-3 py-3"
      style={{ borderBottom: "1px solid #2f3336" }}
    >
      <div className="d-flex gap-3">
        <div
          className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
          style={{
            width: "42px",
            height: "42px",
            backgroundColor: "#1d9bf0",
            fontSize: "1rem",
          }}
        >
          {(authorName?.[0] || "M").toUpperCase()}
        </div>

        <div className="flex-grow-1">
          {showMeta && (
            <div className="d-flex flex-wrap gap-2 mb-2">
              <input
                type="text"
                className="form-control form-control-sm bg-dark text-white border-secondary"
                style={{ maxWidth: "160px" }}
                placeholder="Display Name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
              <input
                type="text"
                className="form-control form-control-sm bg-dark text-white border-secondary"
                style={{ maxWidth: "150px" }}
                placeholder="@handle"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
              <input
                type="text"
                className="form-control form-control-sm bg-dark text-white border-secondary"
                placeholder="Optional headline..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          )}

          <textarea
            rows={2}
            maxLength={MAX_CHARS}
            className="w-100 border-0 bg-transparent text-white"
            style={{
              resize: "none",
              outline: "none",
              fontSize: "1.15rem",
              lineHeight: "1.4",
            }}
            placeholder={placeholder}
            value={body}
            onFocus={() => setShowMeta(true)}
            onChange={(e) => {
              setBody(e.target.value);
              if (error) setError("");
            }}
          />

          {mediaType !== "none" && (
            <div className="mb-2">
              <div className="d-flex align-items-center gap-2 mb-2">
                <input
                  type="url"
                  className="form-control form-control-sm bg-dark text-white border-secondary"
                  placeholder={
                    mediaType === "video"
                      ? "Paste direct .mp4 video URL..."
                      : "Paste image URL..."
                  }
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                />
                {mediaType === "image" && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-info flex-shrink-0"
                    onClick={handleAttachRandomImage}
                  >
                    Random
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setMediaType("none");
                    setMediaUrl("");
                  }}
                  title="Remove media"
                >
                  <AiOutlineClose size={14} />
                </button>
              </div>

              {mediaUrl && mediaType === "image" && (
                <img
                  src={mediaUrl}
                  alt="Preview"
                  className="w-100 rounded-4 object-fit-cover"
                  style={{ maxHeight: "220px", border: "1px solid #2f3336" }}
                />
              )}

              {mediaUrl && mediaType === "video" && (
                <video
                  src={mediaUrl}
                  controls
                  muted
                  className="w-100 rounded-4"
                  style={{ maxHeight: "220px", border: "1px solid #2f3336" }}
                />
              )}
            </div>
          )}

          <div className="d-flex align-items-center gap-2 mb-2">
            <AiOutlineTag style={{ color: "#1d9bf0" }} size={16} />
            <input
              type="text"
              className="w-100 border-0 bg-transparent text-info small"
              style={{ outline: "none" }}
              placeholder="Add tags separated by spaces (e.g. react webdev ai)"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
          </div>

          {error && <div className="text-danger small mb-2">{error}</div>}

          <div
            className="d-flex align-items-center justify-content-between pt-2"
            style={{ borderTop: "1px solid #2f3336" }}
          >
            <div className="d-flex align-items-center gap-1">
              <button
                type="button"
                onClick={handleAttachRandomImage}
                className="btn btn-sm rounded-circle p-2 border-0"
                style={{ color: "#1d9bf0" }}
                title="Attach photo"
              >
                <AiOutlinePicture size={19} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMediaType("video");
                  if (!mediaUrl) {
                    setMediaUrl(
                      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                    );
                  }
                }}
                className="btn btn-sm rounded-circle p-2 border-0"
                style={{ color: "#1d9bf0" }}
                title="Attach video"
              >
                <AiOutlineVideoCamera size={19} />
              </button>

              <button
                type="button"
                onClick={() => setShowMeta((prev) => !prev)}
                className="btn btn-sm rounded-pill d-inline-flex align-items-center gap-1 ms-1"
                style={{ color: "#1d9bf0", background: "rgba(29,155,240,0.1)" }}
              >
                <AiOutlineUser size={15} />
                <span style={{ fontSize: "0.8rem" }}>@{userId}</span>
              </button>
            </div>

            <div className="d-flex align-items-center gap-3">
              <span
                className="small"
                style={{
                  color:
                    remaining < 20
                      ? "#f91880"
                      : remaining < 50
                      ? "#ffd400"
                      : "#71767b",
                }}
              >
                {remaining}
              </span>

              <button
                type="submit"
                disabled={!body.trim()}
                className="btn rounded-pill fw-bold px-3 py-1"
                style={{
                  backgroundColor: body.trim() ? "#1d9bf0" : "#0f4e78",
                  color: body.trim() ? "#ffffff" : "#808080",
                  border: "none",
                }}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default CreatePost;