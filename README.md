# SocialPedia

A responsive, client-side social feed and microblogging web application built with **React**, **Context API + `useReducer`**, and **Bootstrap 5**. Users can publish posts with custom hashtags, filter content in real time, react to posts, and persist their feed across sessions via `localStorage`.

## Features

- **Create & Publish Posts:** Validated post composer with automatic hashtag parsing (`#tag` normalization and deduplication) and instant feed redirection.
- **Interactive Feed:** Upvote/react to posts, click any `#tag` pill to filter matching posts, or delete posts directly from cards.
- **Real-Time Search & Filtering:** Search across post titles, body copy, `@usernames`, and `#tags` from the sticky navigation bar.
- **Persistent Client State:** Powered by React `Context` + `useReducer` synchronized with `localStorage`, complete with a one-click sample feed reset.
- **Responsive Layout:** Adaptive CSS Grid feed with a sticky navigation sidebar and mobile-friendly header.

## Tech Stack

- **Frontend:** React 18, Vite
- **State Management:** React Context API & `useReducer`
- **Styling & Icons:** Bootstrap 5, Custom CSS Grid, `react-icons`
- **Storage:** Browser `localStorage`

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/socialpedia.git
   cd socialpedia