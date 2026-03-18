export default function Terms() {
  return (
    <div style={{
      background: "#02183a",
      minHeight: "100vh",
      padding: "40px"
    }}>
      
      <div style={{
        maxWidth: "1000px",
        margin: "auto",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "30px"
      }}>

        <h1 style={{ color: "#0f172a", marginBottom: "20px" }}>
          Terms & Conditions
        </h1>

        <p style={textStyle}>
          Welcome to TechDaily. By accessing this website, you agree to the following terms.
        </p>

        <h2 style={headingStyle}>1. Use of Website</h2>
        <p style={textStyle}>
          You agree to use this website only for lawful purposes and not misuse any content or services.
        </p>

        <h2 style={headingStyle}>2. Intellectual Property</h2>
        <p style={textStyle}>
          All content on this website is owned by TechDaily and protected by copyright laws.
        </p>

        <h2 style={headingStyle}>3. User Responsibilities</h2>
        <p style={textStyle}>
          Users must provide accurate information and avoid harmful or illegal activity.
        </p>

        <h2 style={headingStyle}>4. Limitation of Liability</h2>
        <p style={textStyle}>
          We are not responsible for any damages resulting from the use of this website.
        </p>

        <h2 style={headingStyle}>5. Changes to Terms</h2>
        <p style={textStyle}>
          We may update these terms at any time without prior notice.
        </p>

        <p style={{ marginTop: "30px", fontWeight: "bold" }}>
          Last Updated: March 2026
        </p>

      </div>
    </div>
  );
}

// styles
const headingStyle = {
  marginTop: "25px",
  color: "#0f172a"
};

const textStyle = {
  color: "#475569",
  marginTop: "10px"
};