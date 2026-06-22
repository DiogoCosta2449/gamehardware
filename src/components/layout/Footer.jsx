import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <h3 style={{ color: '#10b981', fontWeight: 800, fontSize: '1.5rem' }}>
            Game<span style={{ color: 'white' }}>Hardware</span>.pt
          </h3>
          <p style={{ marginTop: '1rem', lineHeight: 1.5 }}>
            A tua loja de confiança para o melhor hardware gaming e tecnologia.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 GameHardware. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;