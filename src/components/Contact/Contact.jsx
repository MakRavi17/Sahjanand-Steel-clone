import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact__header">
        <h1 className="contact__title">Get In Touch</h1>
        <p className="contact__subtitle">
          Ready to start your project? Contact us today for a free consultation and quote. We're here to help bring your vision to life.
        </p>
      </div>

      <div className="contact__container">
        <div className="contact__info">
          <h2 className="contact__info-title">Contact Information</h2>

          <div className="contact__info-item">
            <div className="contact__info-icon">
              <span>📍</span>
            </div>
            <div className="contact__info-content">
              <h3>Address</h3>
              <p>
                G F, Rudveda Life Line, 17, Anand - Sojitra Rd<br />
                opp. Meldi Mata Mandir, At. Valasan, Anand<br />
                Gujarat, 388325<br />
                India
              </p>
            </div>
          </div>

          <div className="contact__info-item">
            <div className="contact__info-icon">
              <span>📞</span>
            </div>
            <div className="contact__info-content">
              <h3>Contact</h3>
              <p>
                <strong>Kamlesh Patel:</strong> +91 99240 47013<br />
                <strong>Hitesh Patel:</strong> +91 97232 94338<br />
                <span className="contact__info-note">Call for immediate assistance</span>
              </p>
            </div>
          </div>

          <div className="contact__info-item">
            <div className="contact__info-icon">
              <span>💬</span>
            </div>
            <div className="contact__info-content">
              <h3>WhatsApp</h3>
              <p>
                +91 99240 47013 • 91 97232 94338<br />
                <span className="contact__info-note">Quick queries and updates</span>
              </p>
            </div>
          </div>

          <div className="contact__info-item">
            <div className="contact__info-icon">
              <span>📧</span>
            </div>
            <div className="contact__info-content">
              <h3>Email</h3>
              <p>
                sahjanandsteel77@gmail.com<br />
                <span className="contact__info-note">Send detailed requirements</span>
              </p>
            </div>
          </div>

          <div className="contact__info-item">
            <div className="contact__info-icon">
              <span>🕒</span>
            </div>
            <div className="contact__info-content">
              <h3>Business Hours</h3>
              <p>
                Monday - Saturday: 9:00 AM - 7:00 PM<br />
                Sunday: 10:00 AM - 5:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="contact__form-wrapper">
          <h2 className="contact__form-title">Send Us a Message</h2>
          <form className="contact__form">
            <div className="contact__form-row">
              <div className="contact__form-group">
                <label For="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="contact__form-group">
                <label For="phone">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
            </div>

            <div className="contact__form-group">
              <label For="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="contact__form-group">
              <label For="service">Service Required</label>
              <select id="service" name="service">
                <option value="">Select a service</option>
                <option value="custom-jali">Custom Stainless Jali</option>
                <option value="water-taps">Decorative Water Taps</option>
                <option value="entrance-gate">Entrance Gate with Jali Work</option>
                <option value="railings">Railings and Balustrades</option>
                <option value="kitchen-platform">Kitchen Platforms</option>
                <option value="custom-fabrication">Custom Fabrication</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="contact__form-group">
              <label For="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Please describe requirements, preferred timeline, and any specific details..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact__form-btn">
              <span>✉️</span> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
