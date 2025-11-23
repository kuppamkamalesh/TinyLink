import { useEffect, useState } from "react";
import api from "../api/client";
import CreateForm from "../components/CreateForm";
import LinksList from "../components/LinksList";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [search, setSearch] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [loading, setLoading] = useState(true);

  // toast: { type: 'success' | 'error', message: string }
  const [toast, setToast] = useState(null);

  // stats modal
  const [selectedLink, setSelectedLink] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 2200);
  };

  const loadLinks = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/links");
      setLinks(data);
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to load links.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLinks();
  }, []);

  const handleCreate = async ({ targetUrl, customCode }) => {
    try {
      const { data } = await api.post("/api/links", {
        target_url: targetUrl,
        code: customCode || undefined,
      });
      setLinks((prev) => [data, ...prev]);
      showToast("success", "Short link created.");
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.error ||
        "Failed to create link (maybe code exists).";
      showToast("error", msg);
      throw err; // so CreateForm can handle if needed
    }
  };

  const handleDelete = async (code) => {
    try {
      await api.delete(`/api/links/${code}`);
      setLinks((prev) => prev.filter((l) => l.code !== code));
      showToast("success", "Link deleted.");
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to delete link.");
    }
  };

  // optimistic UI update for clicks/last_clicked
  const handleLinkOpened = (code) => {
    setLinks((prev) =>
      prev.map((l) =>
        l.code === code
          ? {
              ...l,
              clicks: (l.clicks || 0) + 1,
              last_clicked: new Date().toISOString(),
            }
          : l
      )
    );
  };

  const handleShowStats = (link) => {
    setSelectedLink(link);
  };

  const handleCloseStats = () => {
    setSelectedLink(null);
  };

  const filtered = links.filter((l) =>
    l.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* TOAST */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          {links.length ? `Total links: ${links.length}` : "No links yet."}
        </div>

        <div className="toolbar-right">
          <input
            className="search-input"
            placeholder="Filter by code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="btn btn-primary"
            onClick={() => setOpenCreate(!openCreate)}
          >
            {openCreate ? "Close" : "+ Create link"}
          </button>
        </div>
      </div>

      {/* Create form panel */}
      <div className={`collapsible ${openCreate ? "open" : ""}`}>
        <div className="collapsible-inner">
          <CreateForm onCreate={handleCreate} />
        </div>
      </div>

      {/* Links */}
      <div className="links-section">
        {loading ? (
          <p className="empty-text">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="empty-text">No links match this filter.</p>
        ) : (
          <LinksList
            links={filtered}
            onDelete={handleDelete}
            onLinkOpened={handleLinkOpened}
            onShowStats={handleShowStats}
          />
        )}
      </div>

      {/* Stats modal */}
      {selectedLink && (
        <div className="modal-backdrop" onClick={handleCloseStats}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                Stats — <span>{selectedLink.code}</span>
              </div>
              <button className="modal-close" onClick={handleCloseStats}>
                ×
              </button>
            </div>

            <div className="modal-body">
              <div>
                <label>Short URL</label>
                <span>
                  {BACKEND_BASE}/{selectedLink.code}
                </span>
              </div>

              <div>
                <label>Target URL</label>
                <span>{selectedLink.target_url}</span>
              </div>

              <div>
                <label>Total clicks</label>
                <span>{selectedLink.clicks}</span>
              </div>

              <div>
                <label>Last clicked</label>
                <span>
                  {selectedLink.last_clicked
                    ? new Date(selectedLink.last_clicked).toLocaleString()
                    : "Never"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const BACKEND_BASE =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";
