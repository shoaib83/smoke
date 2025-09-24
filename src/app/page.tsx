 export default function Home() {
  return (
    <main style={{ 
      fontFamily: "Arial, sans-serif", 
      padding: "40px", 
      background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      minHeight: "100vh",
      color: "#fff"
    }}>
      <header style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
          Welcome to My Next.js 15 Project
        </h1>
        <p style={{ fontSize: "20px" }}>
          This is a modern and responsive Home Page built with Next.js.
        </p>
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
        <div style={{ background: "#ffffff22", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
          <h2>🚀 Fast</h2>
          <p>Next.js 15 makes your project blazing fast with modern rendering.</p>
        </div>
        <div style={{ background: "#ffffff22", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
          <h2>🎨 Stylish</h2>
          <p>Simple but professional design with gradients and clean layout.</p>
        </div>
        <div style={{ background: "#ffffff22", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
          <h2>⚡ Optimized</h2>
          <p>Lightweight code with no extra packages, only pure Next.js.</p>
        </div>
      </section>

      <footer style={{ marginTop: "60px", textAlign: "center", fontSize: "14px", opacity: 0.8 }}>
        © 2025 My Next.js Project. All rights reserved.
      </footer>
    </main>
  );
}
