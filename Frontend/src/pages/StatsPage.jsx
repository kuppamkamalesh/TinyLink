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
