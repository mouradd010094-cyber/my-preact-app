function App() {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      height: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* Left side: Login form */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f0f2f5"
      }}>
        <div style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "320px"
        }}>
          <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Login</h2>
          <input
            type="text"
            placeholder="Username"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "6px"
            }}
          />
          <input
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
              border: "1px solid #ccc",
              borderRadius: "6px"
            }}
          />
          <button style={{
            width: "100%",
            padding: "10px",
            background: "#4CAF50",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            Login
          </button>
          <p style={{ marginTop: "15px", textAlign: "center" }}>
            Don’t have an account?{" "}
            <a href="#" style={{ color: "#4CAF50", textDecoration: "none" }}>
              Sign Up
            </a>
          </p>
        </div>
      </div>

      {/* Right side: Banner */}
      <div style={{
        background: "url('https://picsum.photos/800/600') center/cover no-repeat"
      }}>
        {/* ممكن تحط لوجو أو نص فوق الصورة */}
        <div style={{
          background: "rgba(0,0,0,0.5)",
          color: "#fff",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "2rem",
          fontWeight: "bold"
        }}>
          Welcome Back 
        </div>
      </div>
    </div>
  );
}

export default App;
