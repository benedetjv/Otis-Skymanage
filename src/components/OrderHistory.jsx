import React from "react";
import { FaCheckCircle, FaClock, FaTools, FaCommentAlt } from "react-icons/fa";

const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch (e) {
    return iso;
  }
};

const OrderHistory = ({ history = [] }) => {
  if (!history || history.length === 0) {
    return (
      <div className="history-body muted-note">
        Sem histórico para esta ordem.
      </div>
    );
  }

  const pickIcon = (action) => {
    const a = (action || "").toLowerCase();
    if (a.includes("concl") || a.includes("conclu"))
      return <FaCheckCircle className="timeline-icon success" />;
    if (a.includes("agend") || a.includes("inicio") || a.includes("início"))
      return <FaClock className="timeline-icon info" />;
    if (a.includes("instal") || a.includes("visita") || a.includes("técn"))
      return <FaTools className="timeline-icon warning" />;
    return <FaCommentAlt className="timeline-icon muted" />;
  };

  return (
    <div className="history-body">
      <div className="timeline">
        {history.map((h, idx) => (
          <div
            key={h.id}
            className={`history-row ${
              idx === history.length - 1 ? "last" : ""
            }`}
          >
            <div className="timeline-marker">{pickIcon(h.action)}</div>
            <div className="history-content">
              <div className="history-meta">
                <div className="time">{formatDate(h.timestamp)}</div>
                <div className="author">{h.author}</div>
              </div>
              <div className="history-card">
                <div className="history-title">
                  {h.action}{" "}
                  {h.meta && <span className="muted-note">— {h.meta}</span>}
                </div>
                <div className="details">{h.details}</div>
                {h.attachments && h.attachments.length > 0 && (
                  <div className="history-attachments">
                    <strong>Anexos:</strong>
                    <ul>
                      {h.attachments.map((a, i) => (
                        <li key={i}>
                          <a href={a.url} target="_blank" rel="noreferrer">
                            {a.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
