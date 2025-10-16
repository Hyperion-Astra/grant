import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import {
  FiUsers,
  FiFileText,
  FiGrid,
  FiLogOut,
  FiCheckCircle,
  FiXCircle,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { auth, db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [grants, setGrants] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  // Fetch users and grants
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        const grantsSnap = await getDocs(collection(db, "grants"));
        setUsers(usersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setGrants(grantsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Register new user
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        newUser.email,
        newUser.password
      );
      const user = userCredential.user;
      await addDoc(collection(db, "users"), {
        uid: user.uid,
        name: newUser.name,
        email: newUser.email,
        role: "client",
        createdAt: serverTimestamp(),
      });
      setMessage("✅ User registered successfully!");
      setNewUser({ name: "", email: "", password: "" });
    } catch (error) {
      console.error("Error registering user:", error);
      setMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Approve or reject grants
  const updateGrantStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, "grants", id), { status });
      setGrants((prev) =>
        prev.map((g) => (g.id === id ? { ...g, status } : g))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // Logout
  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/login";
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      );
    }

    switch (activeTab) {
      case "overview":
        return (
          <div className="overview">
            <h2>Dashboard Overview</h2>
            <div className="cards">
              <div className="card">
                <h3>Total Users</h3>
                <p>{users.length}</p>
              </div>
              <div className="card">
                <h3>Total Grants</h3>
                <p>{grants.length}</p>
              </div>
              <div className="card">
                <h3>Pending Approvals</h3>
                <p>
                  {grants.filter((g) => g.status === "pending").length || 0}
                </p>
              </div>
            </div>
          </div>
        );

      case "users":
        return (
          <div className="users">
            <h2>User Management</h2>
            <form className="user-form" onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Full Name"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({ ...newUser, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser({ ...newUser, password: e.target.value })
                }
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create User"}
              </button>
            </form>
            {message && <p className="message">{message}</p>}

            <h3>Registered Users</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );

      case "grants":
        return (
          <div className="grants">
            <h2>Manage Grants</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Grant Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {grants.length > 0 ? (
                  grants.map((g) => (
                    <tr key={g.id}>
                      <td>{g.name || "Unknown"}</td>
                      <td>{g.type || "N/A"}</td>
                      <td>{g.amount || "N/A"}</td>
                      <td
                        className={`status ${
                          g.status === "approved"
                            ? "approved"
                            : g.status === "rejected"
                            ? "rejected"
                            : "pending"
                        }`}
                      >
                        {g.status || "pending"}
                      </td>
                      <td>
                        <button
                          className="approve-btn"
                          onClick={() => updateGrantStatus(g.id, "approved")}
                        >
                          <FiCheckCircle /> Approve
                        </button>
                        <button
                          className="reject-btn"
                          onClick={() => updateGrantStatus(g.id, "rejected")}
                        >
                          <FiXCircle /> Reject
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No grant requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="admin-dashboard">
      <aside className={`sidebar ${sidebarOpen ? "" : "collapsed"}`}>
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <ul className="sidebar-menu">
          <li
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            <FiGrid /> <span>Overview</span>
          </li>
          <li
            className={activeTab === "users" ? "active" : ""}
            onClick={() => setActiveTab("users")}
          >
            <FiUsers /> <span>Users</span>
          </li>
          <li
            className={activeTab === "grants" ? "active" : ""}
            onClick={() => setActiveTab("grants")}
          >
            <FiFileText /> <span>Grants</span>
          </li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut /> <span>Logout</span>
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Global Relief Admin</h1>
        </header>
        <section className="content">{renderContent()}</section>
      </main>
    </div>
  );
};

export default AdminDashboard;
