function Dashboard({ setIsLoggedIn }) {
  return (
    <div style={styles.container}>
      <h1>🎉 My Task Dashboard</h1>

      <p>Welcome! You are logged in.</p>

      <button onClick={() => setIsLoggedIn(false)} style={styles.button}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    textAlign: "center",
    paddingTop: "100px",
    background: "#d9faff",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    cursor: "pointer",
  },
};

export default Dashboard;