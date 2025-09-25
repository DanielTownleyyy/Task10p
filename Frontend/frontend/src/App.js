import React from "react";
import Newsletter from "./Newsletter";
import Footer from "./Footer";

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to DEV@Deakin 🚀</h1>
        <p>Connecting developers at Deakin University with resources, tutorials, and community support.</p>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <h2>Sign up to our Daily Insider</h2>
        <p>Get the latest articles, tutorials, and updates right in your inbox.</p>
        <Newsletter />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
