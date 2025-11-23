// import { useState } from "react";

// export default function CreateForm({ onCreate }) {
//   const [targetUrl, setTargetUrl] = useState("");
//   const [customCode, setCustomCode] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!targetUrl.trim()) return;

//     onCreate(targetUrl, customCode || undefined);
//     setTargetUrl("");
//     setCustomCode("");
//   };

//   return (
//     <form className="create-form" onSubmit={handleSubmit}>
//       <input
//         type="text"
//         placeholder="Enter target URL…"
//         value={targetUrl}
//         onChange={(e) => setTargetUrl(e.target.value)}
//         className="create-input"
//       />

//       <input
//         type="text"
//         placeholder="Custom code (optional)"
//         value={customCode}
//         onChange={(e) => setCustomCode(e.target.value)}
//         className="create-input"
//       />

//       <button type="submit" className="btn-primary create-btn">
//         Create
//       </button>
//     </form>
//   );
// }

import { useState } from "react";

export default function CreateForm({ onCreate }) {
  const [targetUrl, setTargetUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!targetUrl.trim()) return;

    try {
      setSubmitting(true);
      // IMPORTANT: pass an object, this matches Dashboard.handleCreate
      await onCreate({ targetUrl, customCode });
      setTargetUrl("");
      setCustomCode("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter target URL…"
        value={targetUrl}
        onChange={(e) => setTargetUrl(e.target.value)}
        className="create-input"
      />

      <input
        type="text"
        placeholder="Custom code (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
        className="create-input"
      />

      <button
        type="submit"
        className="btn-primary create-btn"
        disabled={submitting}
      >
        {submitting ? "Creating..." : "Create"}
      </button>
    </form>
  );
}
