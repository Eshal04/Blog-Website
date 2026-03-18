export default function PrivacyPolicy() {
  return (
    <div style={{
      background: "#00162c",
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
          Privacy Policy
        </h1>

        <p style={textStyle}>
          Your privacy is important to us. This policy explains how we collect and use your data.
        </p>

        <h2 style={headingStyle}>1. Information We Collect</h2>
        <p style={textStyle}>
          We may collect personal information such as name and email when you interact with our website.
        </p>

        <h2 style={headingStyle}>2. How We Use Data</h2>
        <p style={textStyle}>
          Your data is used to improve our services and provide better user experience.
        </p>

        <h2 style={headingStyle}>3. Data Protection</h2>
        <p style={textStyle}>
          We take security measures to protect your information from unauthorized access.
        </p>

        <h2 style={headingStyle}>4. Cookies</h2>
        <p style={textStyle}>
          We use cookies to enhance website performance and analyze traffic.
        </p>

        <h2 style={headingStyle}>5. User Rights</h2>
        <p style={textStyle}>
          You can request to access, update, or delete your personal data.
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