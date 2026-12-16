import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import "./App.css";
import Header from "./components/Navbar/Header";
import CreatePost from "./components/Post/CreatePost";
import PostList from "./components/PostList/PostList";
import Sidebar from "./components/SiderBar/Sidebar";
import PostListProvider from "./store/post-list-store";

function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [feedTab, setFeedTab] = useState("forYou");
  const [searchQuery, setSearchQuery] = useState("");
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const handleTagFilter = (tag) => {
    setSearchQuery(tag);
    setActiveNav("explore");
  };

  return (
    <PostListProvider>
      <div className="x-shell">
        <Sidebar
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          onOpenComposeModal={() => setIsComposeOpen(true)}
        />

        <main className="d-flex flex-grow-1 justify-content-center">
          <PostList
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeNav={activeNav}
            feedTab={feedTab}
            setFeedTab={setFeedTab}
          />

          <Header
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSelectTag={handleTagFilter}
          />
        </main>

        {isComposeOpen && (
          <div
            className="x-modal-backdrop"
            onClick={() => setIsComposeOpen(false)}
          >
            <div
              className="x-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="d-flex align-items-center justify-content-between px-3 py-2"
                style={{ borderBottom: "1px solid #2f3336" }}
              >
                <button
                  type="button"
                  className="btn btn-sm border-0 rounded-circle text-white"
                  onClick={() => setIsComposeOpen(false)}
                  aria-label="Close modal"
                >
                  <AiOutlineClose size={18} />
                </button>
                <span className="small" style={{ color: "#71767b" }}>
                  New Post
                </span>
              </div>

              <CreatePost
                placeholder="Post an update to the timeline..."
                onSuccess={() => {
                  setIsComposeOpen(false);
                  setActiveNav("home");
                }}
              />
            </div>
          </div>
        )}
      </div>
    </PostListProvider>
  );
}

export default App;