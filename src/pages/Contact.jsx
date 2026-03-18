export default function Contact() {
  return (
    <div style={{
      background: "#f1f5f9",
      minHeight: "100vh",
      padding: "40px"
    }}>
      
      <div style={{
        maxWidth: "1000px",
        margin: "auto",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        display: "flex",
        flexWrap: "wrap",
        overflow: "hidden"
      }}>

        {/* LEFT SIDE (INFO) */}
        <div style={{
          flex: "1",
          background: "#0f172a",
          color: "white",
          padding: "30px"
        }}>
          <h2>Contact Us</h2>
          <p style={{ marginTop: "10px", color: "#cbd5f5" }}>
            We'd love to hear from you! Reach out for any queries or collaboration.
          </p>

          <p style={{ marginTop: "20px" }}>
            📧 contact@techdaily.com
          </p>

          <p>📍 Faisalabad, Pakistan</p>

          <p>⏰ Mon - Fri: 9am - 6pm</p>
        </div>

      
      </div>
    </div>
  );
}

// reusable style
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #cbd5e1"
};