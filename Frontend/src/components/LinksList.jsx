// import { Link } from "react-router-dom";

// const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

// function format(dt) {
//   if (!dt) return "Never";
//   return new Date(dt).toLocaleString();
// }

// export default function LinksList({ links, onDelete, onLinkOpened }) {
//   return (
//     <div className="links-wrapper">
//       {links.map((link) => {
//         const shortUrl = `${BACKEND}/${link.code}`;

//         return (
//           <div className="pro-card" key={link.code}>
//             {/* HEADER */}
//             <div className="pro-card-header">
//               <div className="pro-card-title">
//                 {/* Clicking the code should:
//                    1) update clicks/last_clicked in UI
//                    2) open the short link (which also hits backend redirect)
//                 */}
//                 <a
//                   href={shortUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="pro-code"
//                   onClick={() => onLinkOpened(link.code)}
//                 >
//                   {link.code}
//                 </a>

//                 <span className="pro-short">{shortUrl}</span>
//               </div>
//             </div>

//             {/* TARGET URL (this is just the destination, no click count here) */}
//             <div className="pro-target">
//               <a
//                 href={link.target_url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 {link.target_url}
//               </a>
//             </div>

//             {/* METADATA */}
//             <div className="pro-meta">
//               <div className="pro-meta-item">
//                 <label>Clicks</label>
//                 <span>{link.clicks}</span>
//               </div>

//               <div className="pro-meta-item">
//                 <label>Last Clicked</label>
//                 <span>{format(link.last_clicked)}</span>
//               </div>
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="pro-actions">
//               {/* Open short URL + update UI immediately */}
//               <button
//                 onClick={() => {
//                   onLinkOpened(link.code);
//                   window.open(shortUrl, "_blank", "noopener,noreferrer");
//                 }}
//               >
//                 Open
//               </button>

//               {/* Copy doesn't logically count as a click, so no onLinkOpened here */}
//               <button onClick={() => navigator.clipboard.writeText(shortUrl)}>
//                 Copy
//               </button>

//               {/* Stats page should not bump click count */}
//               <Link to={`/code/${link.code}`} className="neutral">
//                 Stats
//               </Link>

//               <button className="danger" onClick={() => onDelete(link.code)}>
//                 Delete
//               </button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

function format(dt) {
  if (!dt) return "Never";
  return new Date(dt).toLocaleString();
}

export default function LinksList({
  links,
  onDelete,
  onLinkOpened,
  onShowStats,
}) {
  return (
    <div className="links-wrapper">
      {links.map((link) => {
        const shortUrl = `${BACKEND}/${link.code}`;

        return (
          <div className="pro-card" key={link.code}>
            {/* HEADER */}
            <div className="pro-card-header">
              <div className="pro-card-title">
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pro-code"
                  onClick={() => onLinkOpened(link.code)}
                >
                  {link.code}
                </a>
                <span className="pro-short">{shortUrl}</span>
              </div>
            </div>

            {/* TARGET URL */}
            <div className="pro-target">
              <a
                href={link.target_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.target_url}
              </a>
            </div>

            {/* METADATA */}
            <div className="pro-meta">
              <div className="pro-meta-item">
                <label>Clicks</label>
                <span>{link.clicks}</span>
              </div>
              <div className="pro-meta-item">
                <label>Last Clicked</label>
                <span>{format(link.last_clicked)}</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="pro-actions">
              <button
                onClick={() => {
                  onLinkOpened(link.code);
                  window.open(shortUrl, "_blank", "noopener,noreferrer");
                }}
              >
                Open
              </button>

              <button onClick={() => navigator.clipboard.writeText(shortUrl)}>
                Copy
              </button>

              <button className="neutral" onClick={() => onShowStats(link)}>
                Stats
              </button>

              <button className="danger" onClick={() => onDelete(link.code)}>
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
