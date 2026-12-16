import React, { useContext } from "react";
import Post from "../Card/Post";
import CreatePost from "../Post/CreatePost";
import { PostListData } from "../../store/post-list-store";

const PostList = ({
  searchQuery = "",
  setSearchQuery,
  activeNav = "home",
  feedTab = "forYou",
  setFeedTab,
}) => {
  const { postList, loading, apiError, refreshFromApi } =
    useContext(PostListData);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const navFiltered = postList.filter((post) => {
    if (activeNav === "bookmarks") return Boolean(post.bookmarked);
    if (activeNav === "profile") return Boolean(post.isLocal) || post.userId === "mayank_dev";
    if (activeNav === "home" && feedTab === "following") {
      return Boolean(post.isLocal) || post.reactions >= 20;
    }
    return true;
  });

  const visiblePosts = normalizedQuery
    ? navFiltered.filter((post) => {
        const inTitle = post.title?.toLowerCase().includes(normalizedQuery);
        const inBody = post.body?.toLowerCase().includes(normalizedQuery);
        const inAuthor = post.authorName?.toLowerCase().includes(normalizedQuery);
        const inUser = post.userId?.toLowerCase().includes(normalizedQuery);
        const inTags = Array.isArray(post.tags)
          ? post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
          : false;
        return inTitle || inBody || inAuthor || inUser || inTags;
      })
    : navFiltered;

  const headerTitle =
    activeNav === "bookmarks"
      ? "Bookmarks"
      : activeNav === "profile"
      ? "My Posts"
      : activeNav === "explore"
      ? "Explore"
      : "Home";

  return (
    <section className="x-center-feed">
      <div className="x-sticky-header">
        {activeNav === "home" ? (
          <div className="d-flex">
            <button
              type="button"
              onClick={() => setFeedTab && setFeedTab("forYou")}
              className={`x-tab-btn ${feedTab === "forYou" ? "active" : ""}`}
            >
              For you
              {feedTab === "forYou" && <span className="x-tab-indicator" />}
            </button>
            <button
              type="button"
              onClick={() => setFeedTab && setFeedTab("following")}
              className={`x-tab-btn ${feedTab === "following" ? "active" : ""}`}
            >
              Following
              {feedTab === "following" && <span className="x-tab-indicator" />}
            </button>
          </div>
        ) : (
          <div className="px-3 py-3 d-flex align-items-center justify-content-between">
            <h5 className="m-0 fw-bold" style={{ color: "#e7e9ea" }}>
              {headerTitle}
            </h5>
            {searchQuery && setSearchQuery && (
              <button
                type="button"
                className="btn btn-sm rounded-pill px-3"
                style={{
                  backgroundColor: "#16181c",
                  color: "#1d9bf0",
                  border: "1px solid #2f3336",
                }}
                onClick={() => setSearchQuery("")}
              >
                Clear "{searchQuery}"
              </button>
            )}
          </div>
        )}
      </div>

      {activeNav === "home" && <CreatePost />}

      {normalizedQuery && (
        <div
          className="px-3 py-2 d-flex align-items-center justify-content-between small"
          style={{
            backgroundColor: "#16181c",
            borderBottom: "1px solid #2f3336",
            color: "#71767b",
          }}
        >
          <span>
            Showing <strong style={{ color: "#e7e9ea" }}>{visiblePosts.length}</strong>{" "}
            posts for <strong style={{ color: "#1d9bf0" }}>"{searchQuery}"</strong>
          </span>
          {setSearchQuery && (
            <button
              type="button"
              className="btn btn-sm p-0 border-0"
              style={{ color: "#1d9bf0" }}
              onClick={() => setSearchQuery("")}
            >
              Clear
            </button>
          )}
        </div>
      )}

      {loading && postList.length === 0 ? (
        <div className="p-4 text-center" style={{ color: "#71767b" }}>
          <div
            className="spinner-border spinner-border-sm mb-2"
            style={{ color: "#1d9bf0" }}
            role="status"
          />
          <div>Loading live posts from API...</div>
        </div>
      ) : apiError && postList.length === 0 ? (
        <div className="p-5 text-center">
          <p className="mb-3" style={{ color: "#71767b" }}>
            {apiError}
          </p>
          <button
            type="button"
            className="btn rounded-pill px-4 fw-bold"
            style={{ backgroundColor: "#1d9bf0", color: "#fff" }}
            onClick={refreshFromApi}
          >
            Retry API Fetch
          </button>
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="p-5 text-center" style={{ color: "#71767b" }}>
          <h6 className="fw-bold mb-1" style={{ color: "#e7e9ea" }}>
            Nothing to show here yet
          </h6>
          <p className="small mb-3">
            {activeNav === "bookmarks"
              ? "Bookmark any post using the ribbon icon to save it here."
              : "Try another search keyword or sync fresh posts from the API."}
          </p>
          <div className="d-flex justify-content-center gap-2">
            {normalizedQuery && setSearchQuery && (
              <button
                type="button"
                className="btn btn-sm rounded-pill px-3"
                style={{
                  backgroundColor: "#16181c",
                  color: "#e7e9ea",
                  border: "1px solid #2f3336",
                }}
                onClick={() => setSearchQuery("")}
              >
                Reset Search
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm rounded-pill px-3 fw-bold"
              style={{ backgroundColor: "#1d9bf0", color: "#fff" }}
              onClick={refreshFromApi}
            >
              Sync API Posts
            </button>
          </div>
        </div>
      ) : (
        <div>
          {visiblePosts.map((post) => (
            <Post
              key={post.id}
              post={post}
              onTagClick={(tag) => setSearchQuery && setSearchQuery(tag)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default PostList;