export default function About() {
  return (
    <div style={{
      background: "#f1f5f9",
      minHeight: "100vh",
      padding: "40px"
    }}>

      <div style={{
        maxWidth: "1100px",
        margin: "auto",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        overflow: "hidden"
      }}>

        {/* 🔷 TOP HERO SECTION */}
        <div style={{
          background: "linear-gradient(to right, #0f172a, #1e293b)",
          color: "white",
          padding: "40px",
          textAlign: "center"
        }}>
          <h1 style={{ fontSize: "36px" }}>About TechDaily 🚀</h1>
          <p style={{ marginTop: "10px", color: "#cbd5f5" }}>
            Your daily source of tech knowledge and innovation
          </p>
        </div>

        <div style={{ padding: "30px" }}>

          {/* 🔹 INTRO */}
          <p style={textStyle}>
            TechDaily is a modern platform designed to deliver the latest insights, tutorials, 
            and updates in the world of technology. We aim to simplify complex topics and make 
            learning accessible for everyone.
          </p>

          {/* 🔹 MISSION + VISION */}
          <div style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "30px"
          }}>

            <div style={cardStyle}>
              <h3>🎯 Our Mission</h3>
              <p style={textStyle}>
                To provide high-quality, easy-to-understand content in AI, Web Development, 
                and emerging technologies.
              </p>
            </div>

            <div style={cardStyle}>
              <h3>👁️ Our Vision</h3>
              <p style={textStyle}>
                To become a trusted platform where learners and developers grow together.
              </p>
            </div>

          </div>

          {/* 🔹 WHAT WE OFFER */}
          <h2 style={headingStyle}>What We Offer</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "15px"
          }}>

            <div style={featureBox}> Tech Articles</div>
            <div style={featureBox}> Practical Guides</div>
            <div style={featureBox}> Trending Topics</div>
            <div style={featureBox}> Career Tips</div>

          </div>

          {/* 🔹 WHY CHOOSE US */}
          <h2 style={headingStyle}>Why Choose Us?</h2>
          <p style={textStyle}>
            We focus on simplicity, clarity, and real-world applications. Our content is designed 
            for both beginners and experienced developers to stay updated in the fast-changing tech world.
          </p>

          {/* 🔹 TEAM SECTION */}
          <h2 style={headingStyle}>Our Team</h2>
          <p style={textStyle}>
            TechDaily is built by passionate learners and developers who love sharing knowledge 
            and helping others succeed in tech.
          </p>

          {/* 🔹 FOOT NOTE */}
          <div style={{
            marginTop: "30px",
            padding: "20px",
            background: "#e0f2fe",
            borderRadius: "10px",
            textAlign: "center"
          }}>
            <h3>🚀 Keep Learning, Keep Growing</h3>
          </div>

        </div>
      </div>
    </div>
  );
}

// styles
const headingStyle = {
  marginTop: "30px",
  marginBottom: "10px",
  color: "#0f172a"
};

const textStyle = {
  color: "#475569",
  marginTop: "10px"
};

const cardStyle = {
  flex: "1",
  minWidth: "250px",
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "10px"
};

const featureBox = {
  background: "#0ea5e9",
  color: "white",
  padding: "15px",
  borderRadius: "8px",
  textAlign: "center",
  fontWeight: "bold"
};