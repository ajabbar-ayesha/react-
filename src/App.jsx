import React, { useState } from "react";
import Crad from "./compounds/Crad"; 
import Counter from "./compounds/counter";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      {!isLoggedIn ? (
        <div style={styles.loginCard}>
          <h2>Login</h2>
          <input type="text" placeholder="Username" style={styles.input} />
          <input type="password" placeholder="Password" style={styles.input} />
          <button style={styles.button} onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </div>
      ) : (
        <div>
          <h2>Welcome back!</h2>
          <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "20px" }}>
            <Crad name="Ayesha" />
            <Crad name="Tasbiha" />
          </div>
          <Counter/>
        </div>
      )}
    </div>
  );
}

export default App;

const styles = {
  loginCard: {
    background: "#fff",
    padding: "30px",
    borderRadius: "8px",
    width: "300px",
    margin: "0 auto",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  input: { width: "100%", padding: "10px", margin: "10px 0", borderRadius: "4px", border: "1px solid #ccc" },
  button: { width: "100%", padding: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }
};
