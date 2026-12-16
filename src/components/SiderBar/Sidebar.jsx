import React, { useContext } from "react";
import {
  AiFillHome,
  AiOutlineHome,
  AiOutlineSearch,
  AiOutlineUser,
  AiOutlineSync,
  AiOutlinePlus,
} from "react-icons/ai";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { PostListData } from "../../store/post-list-store";

const Sidebar = ({ activeNav, setActiveNav, onOpenComposeModal }) => {
  const { refreshFromApi, loading } = useContext(PostListData);

  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: activeNav === "home" ? <AiFillHome size={26} /> : <AiOutlineHome size={26} />,
    },
    {
      id: "explore",
      label: "Explore",
      icon: <AiOutlineSearch size={26} />,
    },
    {
      id: "bookmarks",
      label: "Bookmarks",
      icon:
        activeNav === "bookmarks" ? (
          <BsBookmarkFill size={23} />
        ) : (
          <BsBookmark size={23} />
        ),
    },
    {
      id: "profile",
      label: "My Posts",
      icon: <AiOutlineUser size={26} />,
    },
  ];

  return (
    <aside className="x-left-rail">
      <div className="d-flex flex-column gap-1 w-100">
        <button
          type="button"
          onClick={() => setActiveNav("home")}
          className="x-nav-pill mb-1"
          title="SocialPedia"
        >
          <img
            src="/logo.png"
            alt="SocialPedia"
            width="30"
            height="30"
            className="rounded-circle"
          />
          <span className="x-nav-label fw-bold fs-5">SocialPedia</span>
        </button>

        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveNav(item.id)}
            className={`x-nav-pill ${activeNav === item.id ? "active" : ""}`}
          >
            {item.icon}
            <span className="x-nav-label">{item.label}</span>
          </button>
        ))}

        <button
          type="button"
          onClick={refreshFromApi}
          disabled={loading}
          className="x-nav-pill"
          title="Fetch fresh posts from API"
        >
          <AiOutlineSync size={25} />
          <span className="x-nav-label">
            {loading ? "Syncing..." : "Sync API"}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenComposeModal}
          className="x-post-cta"
          title="Create Post"
        >
          <span className="x-nav-label">Post</span>
          <span className="d-inline d-md-none">
            <AiOutlinePlus size={22} />
          </span>
        </button>
      </div>

      <div
        className="d-flex align-items-center gap-2 p-2 rounded-pill w-100"
        style={{ cursor: "pointer" }}
        onClick={() => setActiveNav("profile")}
      >
        <div
          className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
          style={{
            width: "40px",
            height: "40px",
            backgroundColor: "#1d9bf0",
          }}
        >
          M
        </div>
        <div className="x-nav-label lh-sm overflow-hidden">
          <div className="fw-bold text-truncate" style={{ fontSize: "0.92rem" }}>
            Mayank Singh
          </div>
          <div className="text-truncate" style={{ color: "#71767b", fontSize: "0.85rem" }}>
            @mayank_dev
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;