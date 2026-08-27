import { useState, useEffect } from 'react';
import { Copy, RefreshCw, Mail } from 'lucide-react';
import EmailList from './components/EmailList';
import EmailViewer from './components/EmailViewer';
import './index.css';

function App() {
  const [emailAddress, setEmailAddress] = useState('');
  const [emails, setEmails] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [loading, setLoading] = useState(false);

  // Generate random email on load
  useEffect(() => {
    const randomStr = Math.random().toString(36).substring(2, 8);
    const newAddress = `${randomStr}@gmail.com.vxx`;
    setEmailAddress(newAddress);
  }, []);

  // Fetch emails periodically
  const fetchEmails = async () => {
    if (!emailAddress) return;
    setLoading(true);
    try {
      // Backend runs on port 3000
      const res = await fetch(`http://localhost:3000/api/emails/${emailAddress}`);
      if (res.ok) {
        const data = await res.json();
        setEmails(data);
        
        // If viewing an email, update it if needed, or if none selected, don't auto select unless you want to
      }
    } catch (error) {
      console.error("Error fetching emails:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
    const interval = setInterval(fetchEmails, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, [emailAddress]);

  const generateNewAddress = () => {
    const randomStr = Math.random().toString(36).substring(2, 8);
    const newAddress = `${randomStr}@gmail.com.vxx`;
    setEmailAddress(newAddress);
    setEmails([]); // Xóa hộp thư cũ
    setSelectedEmail(null);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(emailAddress);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>
          <Mail style={{ display: 'inline', marginRight: '10px', marginBottom: '-5px' }} size={40} />
          Mail Ảo Vũ Trụ
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Hộp thư dùng một lần siêu bảo mật của bạn</p>
        
        <div className="address-box">
          <span className="email-address-display">{emailAddress || 'Loading...'}</span>
          <button className="btn-icon" onClick={copyToClipboard} title="Sao chép">
            <Copy size={20} />
          </button>
          <button className="btn-icon" onClick={generateNewAddress} title="Đổi địa chỉ mới">
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </header>

      <main className="content-grid">
        <div className="glass-panel email-list-container">
          <EmailList 
            emails={emails} 
            selectedId={selectedEmail?.id} 
            onSelect={setSelectedEmail} 
          />
        </div>
        
        <div className="glass-panel email-viewer-container">
          <EmailViewer email={selectedEmail} />
        </div>
      </main>
    </div>
  );
}

export default App;
