'use client';

import { useState } from 'react';
import { saveEnquiry } from '@/lib/store';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const valid = name.trim().length > 1 && phone.trim().length >= 9 && message.trim().length > 3;

  const submit = () => {
    saveEnquiry({
      id: `ENQ-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    setSent(true);
  };

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Contact</p>
        <h1>Talk to us</h1>
        <p>
          Questions about a meter, strips or delivery? Send a message and we
          will get back to you.
        </p>
      </div>
      <div style={{ padding: '24px 0 56px' }}>
        <div className="two-col" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: 22 }}>
            {sent ? (
              <div>
                <h2 style={{ marginTop: 0 }}>Message sent — thank you!</h2>
                <p className="muted">
                  Thanks, {name}. We will call or message you back on {phone}.
                </p>
                <p className="muted small">
                  Demo form — your message is saved in this browser only and
                  appears in the demo admin dashboard.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Your name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ama Serwaa" />
                  </div>
                  <div className="form-field">
                    <label>Phone / WhatsApp</label>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 024 000 0000" />
                  </div>
                  <div className="form-field full">
                    <label>Your message</label>
                    <textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. Do you deliver to Kumasi? How much are the Ino strips?" />
                  </div>
                </div>
                <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={!valid} onClick={submit}>
                  Send message
                </button>
              </>
            )}
          </div>
          <div>
            <div className="callout">
              <strong>Sample contact page.</strong> VivaChek Solutions&apos;
              real phone number, email and office address will be added here
              once confirmed — none are shown yet because no contact details
              could be verified.
            </div>
            <div className="card" style={{ padding: 22, marginTop: 16 }}>
              <h3 style={{ marginTop: 0 }}>Delivery &amp; payment</h3>
              <p className="muted" style={{ fontSize: 14 }}>
                Nationwide delivery across Ghana. Pay with MTN Mobile Money,
                Telecel Cash, card or cash on delivery.
              </p>
              <h3>Opening hours (sample)</h3>
              <p className="muted" style={{ fontSize: 14 }}>
                Monday – Saturday, 8am – 6pm. To be confirmed by VivaChek
                Solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
