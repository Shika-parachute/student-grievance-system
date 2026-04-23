function Navbar() {
  return (
    <div style={{
      background: "#007bff",
      padding: "10px",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>Grievance System</h3>

      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;