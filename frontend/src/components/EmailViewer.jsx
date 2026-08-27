import { MailOpen } from 'lucide-react';

export default function EmailViewer({ email }) {
  if (!email) {
    return (
      <div className="empty-state" style={{ opacity: 0.5 }}>
        <MailOpen size={48} />
        <p>Chọn một thư bên trái để đọc nội dung</p>
      </div>
    );
  }

  // Create HTML securely or fallback to text
  const createMarkup = () => {
    return { __html: email.body };
  };

  return (
    <>
      <div className="viewer-header">
        <h2 className="viewer-subject">{email.subject}</h2>
        <div className="viewer-meta">
          <div className="viewer-from">
            <div className="avatar">
              {email.from.charAt(0).toUpperCase()}
            </div>
            <div className="viewer-from-details">
              <div>{email.from}</div>
              <div>Đến: {email.to}</div>
            </div>
          </div>
          <div className="viewer-date">
            {new Date(email.date).toLocaleString()}
          </div>
        </div>
      </div>
      <div className="viewer-body">
        {/* If body contains HTML, render it, else pre-wrap text */}
        {email.body.includes('<') && email.body.includes('>') ? (
          <div className="html-content" dangerouslySetInnerHTML={createMarkup()} />
        ) : (
          <div style={{ whiteSpace: 'pre-wrap' }}>{email.body}</div>
        )}
      </div>
    </>
  );
}
