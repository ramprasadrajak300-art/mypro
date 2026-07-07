import "./Contact.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const templateParams = {
      title: formData.subject,
      name: formData.name,
      email: formData.email,
      message: formData.message,
      time: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(
        "service_xt01xkx",          // Service ID
        "template_b8cy2ti",         // Replace with your Template ID
        templateParams,
        "0Yqptgri1oIDsryxk"          // Public Key
      );

      setStatus("✅ Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error(error);
      setStatus("❌ Failed to send message.");
    }

    setLoading(false);
  };

  return (
    <section className="contact" id="contact">

      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-subtitle">
        Have a project or want to get in touch?
        Feel free to contact me.
      </p>

      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-info">

          <div className="contact-card">
            <h3>📍 Address</h3>
            <p>Janaki Gaupalika-4, Banke, Nepal</p>
          </div>

          <div className="contact-card">
            <h3>📧 Email</h3>
            <p>ramprasaddhobi157@gmail.com</p>
          </div>

          <div className="contact-card">
            <h3>📱 Phone</h3>
            <p>+977 9768267000</p>
          </div>

        </div>

        {/* Right Side */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message 🚀"}
          </button>

          {status && (
            <p
              style={{
                marginTop: "20px",
                fontWeight: "600",
                color: status.includes("✅") ? "green" : "red",
              }}
            >
              {status}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;