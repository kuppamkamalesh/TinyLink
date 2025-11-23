// import { useParams, Link as RouterLink } from "react-router-dom";
// import { useEffect, useState } from "react";
// import api from "../api/client";

// const BACKEND_BASE =
//   import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

// function formatDate(iso) {
//   if (!iso) return "Never";
//   try {
//     return new Date(iso).toLocaleString();
//   } catch {
//     return iso;
//   }
// }

// export default function StatsPage() {
//   const { code } = useParams();
//   const [link, setLink] = useState(null);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await api.get(`/api/links/${code}`);
//         setLink(res.data);
//       } catch (err) {
//         console.error(err);
//         setError("Link not found.");
//       }
//     };
//     fetchStats();
//   }, [code]);

//   if (error) {
//     return <p className="empty-text">{error}</p>;
//   }

//   if (!link) {
//     return (
//       <div className="links-section">
//         <div className="link-card skeleton" />
//       </div>
//     );
//   }

//   const shortUrl = `${BACKEND_BASE}/${link.code}`;

//   return (
//     <div>
//       <div className="toolbar" style={{ marginBottom: 12 }}>
//         <div className="toolbar-left">
//           Stats for <strong>{link.code}</strong>
//         </div>
//         <div className="toolbar-right">
//           <RouterLink to="/" className="btn btn-secondary btn-sm">
//             ← Back to dashboard
//           </RouterLink>
//         </div>
//       </div>

//       <div className="links-section">
//         <div className="link-card">
//           <div className="link-card-header">
//             <a
//               className="link-code"
//               href={shortUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               {shortUrl}
//             </a>
//             <span className="link-short">Code: {link.code}</span>
//           </div>

//           <div className="link-target">
//             <strong>Target URL: </strong>
//             <a href={link.target_url} target="_blank" rel="noopener noreferrer">
//               {link.target_url}
//             </a>
//           </div>

//           <div
//             className="link-meta"
//             style={{ marginTop: 8, flexDirection: "column", gap: 2 }}
//           >
//             <span>Total clicks: {link.clicks}</span>
//             <span>Created at: {formatDate(link.created_at)}</span>
//             <span>Last clicked: {formatDate(link.last_clicked)}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/client";

export default function StatsPage() {
  const { code } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/api/links/${code}`).then((res) => setData(res.data));
  }, [code]);

  if (!data) return <p className="empty-text">Loading...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: 12 }}>Stats — {code}</h2>

      <div className="link-card">
        <p>
          <strong>Target URL:</strong> {data.target_url}
        </p>
        <p>
          <strong>Clicks:</strong> {data.clicks}
        </p>
        <p>
          <strong>Last clicked:</strong>{" "}
          {data.last_clicked
            ? new Date(data.last_clicked).toLocaleString()
            : "Never"}
        </p>
      </div>
    </div>
  );
}
