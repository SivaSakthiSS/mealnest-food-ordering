import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Thanks for reaching out! Our MealNest team will respond shortly.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Get In Touch</span>
          <h2>We'd Love to Hear From You</h2>
          <p>Questions, feedback, or catering inquiries — drop us a message.</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="card">
              <p><strong>Phone:</strong> +91 98765 43210</p>
              <p style={{ marginTop: '8px' }}><strong>Email:</strong> hello@mealnest.com</p>
              <p style={{ marginTop: '8px' }}><strong>Address:</strong> 221B MG Road, Coimbatore, Tamil Nadu</p>
              <p style={{ marginTop: '8px' }}><strong>Hours:</strong> Mon–Sun, 10:00 AM – 1:00 AM</p>
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden', height: '240px' }}>
              <iframe
                title="MealNest Location"
                src="https://www.google.com/maps?q=Coimbatore,Tamil%20Nadu&output=embed"
                style={{ width: '100%', height: '100%', border: 0 }}
                loading="lazy"
              />
            </div>
          </div>

          <form className="card" onSubmit={handleSubmit}>
            {status && <div className="alert alert-success">{status}</div>}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cName">Full Name</label>
                <input
                  id="cName"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="cEmail">Email</label>
                <input
                  id="cEmail"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cSubject">Subject</label>
              <input
                id="cSubject"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="cMessage">Message</label>
              <textarea
                id="cMessage"
                rows="4"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
