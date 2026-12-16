import { createContext, useEffect, useReducer, useState } from "react";

const STORAGE_KEY = "socialpedia_x_media_v3";

const SAMPLE_VIDEOS = [
  {
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster: "https://picsum.photos/id/1015/800/450",
  },
  {
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster: "https://picsum.photos/id/1018/800/450",
  },
  {
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    poster: "https://picsum.photos/id/1035/800/450",
  },
  {
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
    poster: "https://picsum.photos/id/1043/800/450",
  },
];

export const PostListData = createContext({
  postList: [],
  loading: false,
  apiError: "",
  addPost: () => {},
  deletePost: () => {},
  likePost: () => {},
  repostPost: () => {},
  bookmarkPost: () => {},
  refreshFromApi: () => {},
});

const postListReducer = (currPostList, action) => {
  switch (action.type) {
    case "SET_POSTS":
      return action.payload;
    case "ADD_POST":
      return [action.payload, ...currPostList];
    case "DELETE_POST":
      return currPostList.filter((post) => post.id !== action.payload.postId);
    case "LIKE_POST":
      return currPostList.map((post) =>
        post.id === action.payload.postId
          ? {
              ...post,
              liked: !post.liked,
              reactions: post.liked ? post.reactions - 1 : post.reactions + 1,
            }
          : post
      );
    case "REPOST_POST":
      return currPostList.map((post) =>
        post.id === action.payload.postId
          ? {
              ...post,
              reposted: !post.reposted,
              reposts: post.reposted ? post.reposts - 1 : post.reposts + 1,
            }
          : post
      );
    case "BOOKMARK_POST":
      return currPostList.map((post) =>
        post.id === action.payload.postId
          ? { ...post, bookmarked: !post.bookmarked }
          : post
      );
    default:
      return currPostList;
  }
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const fetchExternalPosts = async (forceRefresh = false) => {
    setLoading(true);
    setApiError("");

    if (!forceRefresh) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            dispatchPostList({ type: "SET_POSTS", payload: parsed });
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback to live fetch
      }
    }

    try {
      const [postsRes, usersRes, photosRes] = await Promise.all([
        fetch("https://dummyjson.com/posts?limit=15"),
        fetch("https://dummyjson.com/users?limit=100&select=id,firstName,lastName,username,image"),
        fetch("https://picsum.photos/v2/list?page=2&limit=20"),
      ]);

      if (!postsRes.ok) throw new Error("Failed to fetch feed");

      const postsData = await postsRes.json();
      const usersData = usersRes.ok ? await usersRes.json() : { users: [] };
      const photosData = photosRes.ok ? await photosRes.json() : [];

      const userMap = new Map(
        (usersData.users || []).map((u) => [u.id, u])
      );

      const timeLabels = ["12m", "45m", "2h", "4h", "7h", "11h", "1d", "2d"];

      const normalizedPosts = (postsData.posts || []).map((item, idx) => {
        const matchedUser = userMap.get(item.userId);
        const fullName = matchedUser
          ? `${matchedUser.firstName} ${matchedUser.lastName}`
          : `Creator #${item.userId}`;
        const handle = matchedUser
          ? matchedUser.username
          : `creator_${item.userId}`;

        let mediaType = "none";
        let mediaUrl = "";
        let mediaPoster = "";

        if (idx % 4 === 1) {
          const vid = SAMPLE_VIDEOS[Math.floor(idx / 4) % SAMPLE_VIDEOS.length];
          mediaType = "video";
          mediaUrl = vid.url;
          mediaPoster = vid.poster;
        } else if (idx % 4 !== 3) {
          const photo = photosData[idx % Math.max(1, photosData.length)];
          mediaType = "image";
          mediaUrl = photo
            ? `https://picsum.photos/id/${photo.id}/800/450`
            : `https://picsum.photos/seed/socialpedia-${item.id}/800/450`;
        }

        return {
          id: `api-${item.id}`,
          authorName: fullName,
          userId: handle,
          avatar: matchedUser?.image || "",
          title: item.title,
          body: item.body,
          mediaType,
          mediaUrl,
          mediaPoster,
          reactions: item.reactions?.likes ?? 18,
          reposts: Math.max(2, Math.floor((item.reactions?.likes ?? 18) / 4)),
          views: item.views ?? 420,
          tags: Array.isArray(item.tags) ? item.tags : [],
          createdAt: timeLabels[idx % timeLabels.length],
          liked: false,
          reposted: false,
          bookmarked: false,
          isLocal: false,
        };
      });

      dispatchPostList({ type: "SET_POSTS", payload: normalizedPosts });
    } catch {
      setApiError("Could not reach external APIs. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExternalPosts(false);
  }, []);

  useEffect(() => {
    if (postList.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(postList));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [postList]);

  const addPost = (
    authorName,
    userId,
    postTitle,
    postBody,
    tags,
    mediaUrl = "",
    mediaType = "none"
  ) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: `local-${Date.now()}`,
        authorName: authorName.trim() || "Mayank Singh",
        userId: userId.trim().replace(/^@/, "") || "mayank_dev",
        avatar: "",
        title: postTitle.trim(),
        body: postBody.trim(),
        mediaType: mediaUrl.trim() ? mediaType : "none",
        mediaUrl: mediaUrl.trim(),
        mediaPoster: "",
        reactions: 1,
        reposts: 0,
        views: 1,
        tags,
        createdAt: "Just now",
        liked: true,
        reposted: false,
        bookmarked: false,
        isLocal: true,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({ type: "DELETE_POST", payload: { postId } });
  };

  const likePost = (postId) => {
    dispatchPostList({ type: "LIKE_POST", payload: { postId } });
  };

  const repostPost = (postId) => {
    dispatchPostList({ type: "REPOST_POST", payload: { postId } });
  };

  const bookmarkPost = (postId) => {
    dispatchPostList({ type: "BOOKMARK_POST", payload: { postId } });
  };

  const refreshFromApi = () => {
    localStorage.removeItem(STORAGE_KEY);
    fetchExternalPosts(true);
  };

  return (
    <PostListData.Provider
      value={{
        postList,
        loading,
        apiError,
        addPost,
        deletePost,
        likePost,
        repostPost,
        bookmarkPost,
        refreshFromApi,
      }}
    >
      {children}
    </PostListData.Provider>
  );
};

export default PostListProvider;