// src/pages/ClientDashboard.js
import React, { useState, useEffect } from "react";
import "./ClientDashboard.css";
import { auth, db } from "../firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { signOut } from "firebase/auth";

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedGrant, setSelectedGrant] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userGrants, setUserGrants] = useState([]);
  const [user, setUser] = useState(null);

  // Simulated available grants
  const grants = [
    { id: 1, title: "Basic Grant", amount: "$500", fee: "$20" },
    { id: 2, title: "Standard Grant", amount: "$1,000", fee: "$40" },
    { id: 3, title: "Business Grant", amount: "$2,500", fee: "$100" },
    { id: 4, title: "Enterprise Grant", amount: "$5,000", fee: "$200" },
  ];

  // Get current user
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      if (currentUser) fetchUserGrants(currentUser.uid);
    });
    return unsubscribe;
  }, []);

  // Fetch user's applied grants
  const fetchUserGrants = async (uid) => {
    setLoading(true);
    try {
      const q = query(collection(db, "grants"), where("userId", "==", uid));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setUserGrants(data);
    } catch (error) {
      console.error("Error fetching grants:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle selecting a grant
  const handleSelect = (grant) => {
    setSelectedGrant(grant.id === selectedGrant ? null : grant.id);
  };

  // Handle submitting a grant application
  const handleProceed = async () => {
    if (!user || !selectedGrant) return;
    setLoading(true);
    const chosenGrant = grants.find((g) => g.id === selectedGrant);
    try {
      await addDoc(collection(db, "grants"), {
        userId: user.uid,
        email: user.email,
        grantTitle: chosenGrant.title,
        amount: chosenGrant.amount,
        status: "Pending",
        createdAt: new Date(),
      });
      alert("Grant application submitted successfully!");
      setSelectedGrant(null);
      fetchUserGrants(user.uid);
    } catch (error) {
      console.error("Error applying for grant:", error);
      alert("Error submitting application.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/";
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <h2>Welcome, {user?.email || "Guest"}</h2>
              <p>Select a grant to begin your application.</p>
            </div>

            <div className="grant-grid">
              {grants.map((grant) => (
                <div
                  key={grant.id}
                  className={`grant-card ${
                    selectedGrant === grant.id ? "selected" : ""
                  }`}
                  onClick={() => handleSelect(grant)}
                >
                  <h3>{grant.title}</h3>
                  <p className="amount">Amount: {grant.amount}</p>
                  <p className="fee">Clearance Fee: {grant.fee}</p>
                </div>
              ))}
            </div>

            {selectedGrant && (
              <div className="selected-info">
                <p>
                  You have selected:{" "}
                  <strong>
                    {grants.find((g) => g.id === selectedGrant)?.title}
                  </strong>
                </p>
                <button className="proceed-btn" onClick={handleProceed}>
                  Proceed
                </button>
              </div>
            )}
          </div>
        );

      case "myGrants":
        return (
          <div className="my-grants">
            <h2>My Grants</h2>
            {loading ? (
              <div className="spinner"></div>
            ) : userGrants.length === 0 ? (
              <p>No grant applications yet.</p>
            ) : (
              <table className="grants-table">
                <thead>
                  <tr>
                    <th>Grant</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {userGrants.map((grant) => (
                    <tr key={grant.id}>
                      <td>{grant.grantTitle}</td>
                      <td>{grant.amount}</td>
                      <td>{grant.status}</td>
                      <td>
                        {new Date(
                          grant.createdAt?.toDate
                            ? grant.createdAt.toDate()
                            : grant.createdAt
                        ).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );

      case "profile":
        return (
          <div className="profile-section">
            <h2>My Profile</h2>
            {user ? (
              <div className="profile-card">
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
                <p>
                  <strong>User ID:</strong> {user.uid}
                </p>
              </div>
            ) : (
              <p>Please log in to view your profile.</p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="client-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Relief Portal</h2>
        <nav>
          <ul>
            <li
              className={activeTab === "dashboard" ? "active" : ""}
              onClick={() => setActiveTab("dashboard")}
            >
              Dashboard
            </li>
            <li
              className={activeTab === "myGrants" ? "active" : ""}
              onClick={() => setActiveTab("myGrants")}
            >
              My Grants
            </li>
            <li
              className={activeTab === "profile" ? "active" : ""}
              onClick={() => setActiveTab("profile")}
            >
              Profile
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <span>{user?.email}</span>
          <button onClick={handleLogout}>Logout</button>
        </header>
        <div className="content-area">{renderContent()}</div>
      </main>

      {loading && <div className="spinner-overlay"><div className="spinner"></div></div>}
    </div>
  );
};

export default ClientDashboard;
