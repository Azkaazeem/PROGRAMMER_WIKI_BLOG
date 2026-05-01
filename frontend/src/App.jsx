import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useParams } from "react-router-dom";

const API_URL = "http://127.0.0.1:5000/api/topics";

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="flex min-h-16 items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold text-slate-950">CodeWiki</span>
          <span className="hidden text-sm text-slate-500 sm:inline">Programming concepts</span>
        </Link>
        <nav className="text-sm text-slate-600">
          <Link to="/" className="rounded border border-slate-300 px-3 py-2 hover:bg-slate-50">
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Sidebar({ topics, searchTerm, onSearchChange }) {
  const filteredTopics = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return topics;
    }

    return topics.filter((topic) => {
      return (
        topic.title.toLowerCase().includes(query) ||
        topic.overview.toLowerCase().includes(query)
      );
    });
  }, [searchTerm, topics]);

  return (
    <aside className="border-r border-slate-200 bg-slate-50 md:fixed md:bottom-0 md:left-0 md:top-16 md:w-72 md:overflow-y-auto">
      <div className="p-4">
        <label htmlFor="topic-search" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Search topics
        </label>
        <input
          id="topic-search"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search JWT, MVC, SSR..."
          className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-700"
        />
      </div>

      <nav className="px-2 pb-4">
        {filteredTopics.length > 0 ? (
          filteredTopics.map((topic) => (
            <NavLink
              key={topic.id}
              to={`/topics/${topic.id}`}
              className={({ isActive }) =>
                [
                  "block border-l-4 px-3 py-2 text-sm transition",
                  isActive
                    ? "border-slate-900 bg-white font-semibold text-slate-950"
                    : "border-transparent text-slate-700 hover:border-slate-300 hover:bg-white"
                ].join(" ")
              }
            >
              {topic.title}
            </NavLink>
          ))
        ) : (
          <p className="px-3 py-2 text-sm text-slate-500">No matching topics found.</p>
        )}
      </nav>
    </aside>
  );
}

function HomePage({ topics }) {
  return (
    <section>
      <p className="mb-2 text-sm uppercase tracking-wide text-slate-500">Programming reference</p>
      <h1 className="font-serif text-4xl font-semibold text-slate-950">Backend and rendering topics</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
        Browse concise Wikipedia-style notes for common web development concepts. Choose a topic
        from the sidebar or open one from the index below.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {topics.map((topic) => (
          <Link
            key={topic.id}
            to={`/topics/${topic.id}`}
            className="border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-sm"
          >
            <h2 className="font-serif text-2xl font-semibold text-slate-950">{topic.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{topic.overview}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function TopicDetailPage({ topics }) {
  const { id } = useParams();
  const topic = topics.find((item) => item.id === Number(id));

  if (!topic && topics.length > 0) {
    return <Navigate to="/" replace />;
  }

  if (!topic) {
    return null;
  }

  return (
    <article>
      <p className="mb-2 text-sm uppercase tracking-wide text-slate-500">Topic {topic.id}</p>
      <h1 className="border-b border-slate-200 pb-3 font-serif text-4xl font-semibold text-slate-950">
        {topic.title}
      </h1>

      <section className="mt-6">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">Overview</h2>
        <p className="mt-3 max-w-4xl text-lg leading-8 text-slate-700">{topic.overview}</p>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">Example</h2>
        <pre className="mt-3 overflow-x-auto border border-slate-200 bg-slate-950 p-4 text-sm leading-6 text-slate-100">
          <code>{topic.example}</code>
        </pre>
      </section>
    </article>
  );
}

function App() {
  const [topics, setTopics] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTopics = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to load topics");
        }

        const data = await response.json();
        setTopics(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadTopics();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <div className="md:pl-72">
        <Sidebar topics={topics} searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <main className="mx-auto max-w-5xl px-5 py-8 md:px-10 lg:px-12">
          {isLoading && (
            <div className="border border-slate-200 bg-slate-50 p-6 text-slate-600">Loading topics...</div>
          )}

          {error && (
            <div className="border border-red-200 bg-red-50 p-6 text-red-700">
              {error}. Make sure the backend is running on port 5000.
            </div>
          )}

          {!isLoading && !error && (
            <Routes>
              <Route path="/" element={<HomePage topics={topics} />} />
              <Route path="/topics/:id" element={<TopicDetailPage topics={topics} />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
