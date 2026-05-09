import { useState, useEffect } from 'react';
import './App.css';

interface ActionButton {
  id: string;
  label: string;
  image: string;
  url: string;
  color: string;
}

const buttons: ActionButton[] = [
  { id: 'poco', label: 'ポコチャアイテム', image: '/images/1poco.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=gift', color: '#FF6B6B' },
  { id: 'bomb', label: '💣️', image: '/images/2bomb.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=bomb', color: '#4D4D4D' },
  // SFX
  { id: 'p-1', label: 'シャーン', image: '/images/p-1.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=49', color: '#54A0FF' },
  { id: 'p-2', label: 'コッ', image: '/images/p-2.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=77', color: '#54A0FF' },
  { id: 'p-3', label: 'カンッ', image: '/images/p-3.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=56', color: '#54A0FF' },
  { id: 'p-4', label: 'ビヨン', image: '/images/p-4.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=58', color: '#54A0FF' },
  { id: 'p-5', label: 'コーン', image: '/images/p-5.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=68', color: '#54A0FF' },
  { id: 'p-6', label: 'ピーーッ', image: '/images/p-6.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=72', color: '#54A0FF' },
  // Voices
  { id: 'v-uwa', label: 'うわあああ', image: '/images/v-uwa.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=voice_man_uwaa', color: '#FF9F43' },
  { id: 'v-kya1', label: 'いやっ', image: '/images/v-kya1.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=voice_kya1', color: '#FF9F43' },
  { id: 'v-iya', label: 'いやあっ', image: '/images/v-iya.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=voice_iya', color: '#FF9F43' },
  { id: 'v-kya2', label: 'キャー', image: '/images/v-kya2.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=voice_kya2', color: '#FF9F43' },
  { id: 'v-moudame', label: 'もう、だめ', image: '/images/v-moudame.png', url: 'https://pococha-bomb-weapon.up.railway.app/notify?message=voice_moudame', color: '#FF9F43' },
];

function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [showMessageSection, setShowMessageSection] = useState(true);
  const isSending = toastMessage !== null;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const msgParam = params.get('message');
    if (msgParam === '0' || msgParam === 'false') {
      setShowMessageSection(false);
    } else {
      setShowMessageSection(true);
    }
  }, []);

  const showToast = (label: string) => {
    setToastMessage(label);
    setTimeout(() => {
      setToastMessage(null);
    }, 1500);
  };

  const handlePress = (btn: ActionButton) => {
    if (isSending) return;
    showToast(btn.label);
    fetch(btn.url, { mode: 'no-cors' }).catch(() => {});
  };

  const handleSendMessage = () => {
    if (isSending || !message.trim()) return;
    const url = `https://pococha-bomb-weapon.up.railway.app/notify?message=${encodeURIComponent(message)}`;
    showToast('メッセージ');
    fetch(url, { mode: 'no-cors' }).catch(() => {});
    setMessage('');
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>なにを送る？</h1>
      </header>

      <main className="panel">
        <section className="section main-grid">
          {buttons.slice(0, 2).map((btn) => (
            <button
              key={btn.id}
              className="btn large"
              disabled={isSending}
              style={{ '--btn-color': btn.color } as any}
              onClick={() => handlePress(btn)}
            >
              <img src={btn.image} alt={btn.label} />
            </button>
          ))}
        </section>

        <h2 className="section-title">SOUND EFFECTS</h2>
        <section className="section sub-grid">
          {buttons.slice(2, 8).map((btn) => (
            <button
              key={btn.id}
              className="btn small"
              disabled={isSending}
              style={{ '--btn-color': btn.color } as any}
              onClick={() => handlePress(btn)}
            >
              <img src={btn.image} alt={btn.label} />
              <span>{btn.label}</span>
            </button>
          ))}
        </section>

        <h2 className="section-title">VOICE</h2>
        <section className="section sub-grid">
          {buttons.slice(8, 13).map((btn) => (
            <button
              key={btn.id}
              className="btn small image-only"
              disabled={isSending}
              style={{ '--btn-color': btn.color } as any}
              onClick={() => handlePress(btn)}
            >
              <img src={btn.image} alt={btn.label} />
            </button>
          ))}
        </section>

        {showMessageSection && (
          <>
            <h2 className="section-title">MESSAGE</h2>
            <section className="section message-section">
              <div className="message-box">
                <input
                  type="text"
                  className="message-input"
                  placeholder="メッセージを入力"
                  maxLength={20}
                  value={message}
                  disabled={isSending}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button className="send-btn" onClick={handleSendMessage} disabled={isSending || !message.trim()}>
                  送信
                </button>
              </div>
              <div className="character-count">
                {message.length} / 20文字まで
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <p>※電源が入っていないときは送れません</p>
      </footer>

      {toastMessage && (
        <div className="toast">
          {toastMessage} 送信中...
        </div>
      )}
    </div>
  );
}

export default App;
