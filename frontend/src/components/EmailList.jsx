import { Inbox } from 'lucide-react';

export default function EmailList({ emails, selectedId, onSelect }) {
  if (emails.length === 0) {
    return (
      <div className="empty-state">
        <div className="pulse-ring">
          <Inbox size={28} color="#3b82f6" />
        </div>
        <div>
          <h3 style={{ color: '#fff', marginBottom: '0.5rem' }}>Hộp thư trống</h3>
          <p style={{ fontSize: '0.9rem' }}>Đang chờ email mới gửi tới...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="list-header">
        Hộp thư đến
        <span style={{ fontSize: '0.8rem', background: 'rgba(59, 130, 246, 0.2)', padding: '2px 8px', borderRadius: '12px', color: '#60a5fa' }}>
          {emails.length}
        </span>
      </div>
      <div className="emails-scroll">
        {emails.map((email) => (
          <div 
            key={email.id} 
            className={`email-item ${selectedId === email.id ? 'active' : ''}`}
            onClick={() => onSelect(email)}
          >
            <div className="email-item-header">
              <div className="email-sender">{email.from}</div>
              <div className="email-time">
                {new Date(email.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            <div className="email-subject">{email.subject}</div>
            <div className="email-snippet">{email.snippet}</div>
          </div>
        ))}
      </div>
    </>
  );
}
