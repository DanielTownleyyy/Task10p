import React, { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const subscribe = async () => {
    if (!email) {
      setStatus("❌ Missing email");
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          subject: "Newsletter Subscription",
          message: "Please add me to the DEV@Deakin newsletter!",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("✅ Subscription successful!");
      } else {
        setStatus("❌ " + (data.error || "Subscription failed"));
      }
    } catch (error) {
      setStatus("❌ Error connecting to server");
      console.error(error);
    }
  };

  return (
    <div>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={subscribe}>Subscribe</button>
      <p>{status}</p>
    </div>
  );
}

export default Newsletter;
