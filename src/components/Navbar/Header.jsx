import React, { useContext, useEffect, useMemo, useState } from "react";
import { AiOutlineSearch, AiOutlineClose } from "react-icons/ai";
import { PostListData } from "../../store/post-list-store";

const Header = ({ searchQuery, setSearchQuery, onSelectTag }) => {
  const { postList } = useContext(PostListData);
  const [articles, setArticles] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("https://dev.to/api/articles?per_page=4&top=1")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setArticles(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setNewsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const trendingTags = useMemo(() => {
    const counts = new Map();
    postList.forEach((post) => {
      (post.tags || []).forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [postList]);

  return (
    <aside className="x-right-rail">
      <div className="x-right-sticky">
        <div
          className="d-flex align-items-center px-3 py-2 rounded-pill"
          style={{
            backgroundColor: "#16181c",
            border: "1px solid #2f3336",
          }}
        >
          <AiOutlineSearch size={18} style={{ color: "#71767b" }} />
          <input
            type="text"
            className="w-100 border-0 bg-transparent px-2"
            style={{ color: "#e7e9ea", outline: "none", fontSize: "0.92rem" }}
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search posts"
          />
          {searchQuery && (
            <button
              type="button"
              className="btn btn-sm p-0 border-0 rounded-circle"
              style={{ color: "#1d9bf0" }}
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <AiOutlineClose size={15} />
            </button>
          )}
        </div>

        <div className="x-widget-card">
          <div className="px-3 pt-3 pb-2">
            <h6 className="fw-bold m-0" style={{ color: "#e7e9ea", fontSize: "1rem" }}>
              Today's Tech News
            </h6>
            <small style={{ color: "#71767b", fontSize: "0.75rem" }}>
              Live via DEV.to API
            </small>
          </div>

          {newsLoading ? (
            <div className="px-3 py-3 small" style={{ color: "#71767b" }}>
              Fetching headlines...
            </div>
          ) : articles.length === 0 ? (
            <div className="px-3 py-3 small" style={{ color: "#71767b" }}>
              Headlines unavailable right now.
            </div>
          ) : (
            articles.map((article) => {
              const thumb =
                article.social_image ||
                article.cover_image ||
                article.user?.profile_image_90;

              return (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="d-flex align-items-start justify-content-between gap-3 x-widget-item text-decoration-none"
                >
                  <div className="flex-grow-1 min-w-0">
                    <div
                      className="fw-bold mb-1"
                      style={{
                        color: "#e7e9ea",
                        fontSize: "0.86rem",
                        lineHeight: "1.35",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        wordBreak: "break-word",
                      }}
                    >
                      {article.title}
                    </div>
                    <div
                      className="text-truncate"
                      style={{ color: "#71767b", fontSize: "0.76rem" }}
                    >
                      @{article.user?.username || "dev"} ·{" "}
                      {article.reading_time_minutes || 3} min read
                    </div>
                  </div>
                  {thumb && (
                    <img
                      src={thumb}
                      alt={article.title}
                      width="52"
                      height="52"
                      className="rounded-3 flex-shrink-0 object-fit-cover"
                      style={{ backgroundColor: "#2f3336" }}
                    />
                  )}
                </a>
              );
            })
          )}
        </div>

        <div className="x-widget-card">
          <div className="px-3 pt-3 pb-2">
            <h6 className="fw-bold m-0" style={{ color: "#e7e9ea", fontSize: "1rem" }}>
              What's happening
            </h6>
          </div>

          {trendingTags.map(([tag, count], idx) => (
            <div
              key={tag}
              className="x-widget-item"
              onClick={() => onSelectTag && onSelectTag(tag)}
            >
              <div style={{ color: "#71767b", fontSize: "0.75rem" }}>
                #{idx + 1} · Trending topic
              </div>
              <div className="fw-bold" style={{ color: "#e7e9ea", fontSize: "0.92rem" }}>
                #{tag}
              </div>
              <div style={{ color: "#71767b", fontSize: "0.78rem" }}>
                {count} {count === 1 ? "post" : "posts"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Header;