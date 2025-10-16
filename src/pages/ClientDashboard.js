import React, { useState, useEffect } from "react";
import "./ClientDashboard.css";
import { auth, db } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

const ClientDashboard = () => {
  const [user, setUser] = useState(null);
  const [selectedGrant, setSelectedGrant] = useState(null);
  const [showGrantModal, setShowGrantModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [formData, setFormData] = useState({
    FullName: "",
    Address: "",
    Gender: "",
    Age: "",
    MaritalStatus: "",
    PhoneNumber: "",
    Email: "",
    Disability: "",
    DoYouOwnAHouseOrRentedAppartment: "",
  });

  // Grant Types
  const grants = [
    { name: "Startup Empowerment Grant"},
    { name: "Business Growth Grant"},
    { name: "Family Support Grant"},
    { name: "Agriculture & Farmer Grant"},
    { name: "Healthcare Workers Grant"},
    { name: "Education Assistance Grant"},
  ];

  const options = [
    { pay: "$500  ", get: "$22,000" },
    { pay: "$1,000", get: "$50,000,000" },
    { pay: "$2,000", get: "$90,000,000" },
    { pay: "$3,000", get: "$100,000,000" },
    { pay: "$4,000", get: "$150,000,000" },
    { pay: "$5,000", get: "$200,000,000" },
    { pay: "$6,000", get: "$300,000,000" },
    { pay: "$7,000", get: "$450,000,000" },
    { pay: "$8,000", get: "$550,000,000" },
    { pay: "$9,200", get: "$750,000,000" },
    { pay: "$12,000", get: "$1,000,000,000" },
  ];

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser({
        name: currentUser.displayName || "Client User",
        email: currentUser.email,
        uid: currentUser.uid,
      });
    }
  }, []);

  const handleGrantClick = (grant) => {
    setSelectedGrant(grant);
    setShowGrantModal(true);
  };

  const handleSelectOption = (option) => {
    setSelectedOption(option);
    setShowGrantModal(false);
    setShowPaymentModal(true);
  };

  const handlePaymentChoice = (choice) => {
    setFormData({ ...formData, cashOrCheck: choice });
    setShowPaymentModal(false);
    setShowFormModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "grantApplications"), {
      userId: user.uid,
      userEmail: user.email,
      grantType: selectedGrant.name,
      paymentOption: selectedOption,
      ...formData,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    setShowFormModal(false);
    setShowPendingModal(true);
  };

  return (
    <div className="client-dashboard">
      <header className="client-header">
        <h2>Welcome, {user?.name}</h2>
        <p>{user?.email}</p>
      </header>

      <div className="profile-summary">
        <h3>Profile Summary</h3>
        <div className="profile-card">
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Status:</strong> Active</p>
        </div>
      </div>

      <section className="grant-section">
        <h3>Available Grants</h3>
        <div className="grant-grid">
          {grants.map((grant, index) => (
            <div key={index} className="grant-card" onClick={() => handleGrantClick(grant)}>
              <h4>{grant.name}</h4>
              <button>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Modal 1: Grant Options */}
      {showGrantModal && (
        <div className="modal">
          <div className="modal-content scrollable">
            <h3>Select Grant Option</h3>
           <div className="gets">
            <h4 style={{marginLeft: "60px"}}>Clearance Fee</h4>
            <h4 style={{marginRight: "80px"}}>Amount</h4>
           </div>
            <ul>
              {options.map((opt, i) => (
                <li key={i} onClick={() => handleSelectOption(opt)}>
                  Pay <strong>{opt.pay}</strong> → Get <strong>{opt.get}</strong>
                </li>
              ))}
            </ul>
            <button onClick={() => setShowGrantModal(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Modal 2: Payment Choice */}
      {showPaymentModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>How do you want to receive your grant?</h3>
            <div className="payment-options">
              <button onClick={() => handlePaymentChoice("Cash")}>Cash</button>
              <button onClick={() => handlePaymentChoice("Check")}>Check</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Form */}
      {showFormModal && (
        <div className="modal">
          <div className="modal-content scrollable">
            <h3>Fill in your details</h3>
            <form onSubmit={handleSubmit}>
              {Object.keys(formData).map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field.replace(/([A-Z])/g, " $1")}
                  value={formData[field]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                  required
                />
              ))}
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      )}

      {/* Modal 4: Pending */}
      {showPendingModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Your grant request has been submitted!</h3>
            <p>Status: <strong>Pending Admin Approval</strong></p>
            <button onClick={() => setShowPendingModal(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
