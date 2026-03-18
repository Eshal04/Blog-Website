const Footer = () => {
  return (
    <div style={{
      background: "#020617",
      color: "white",
      padding: "30px",
      textAlign: "center"
    }}>
      <h3>TechDaily</h3>

      <p>Latest articles on AI, Web & Technology</p>

      <div style={{ margin: "10px" }}>
        <a href="Hpme" style={{ margin: "10px", color: "white" }}>Home</a>
        <a href="About" style={{ margin: "10px", color: "white" }}>About</a>
        <a href="Contact" style={{ margin: "10px", color: "white" }}>Contact</a>
      </div>

      <p>© 2026 TechDaily. All rights reserved.</p>
    </div>
  );
};

export default Footer;