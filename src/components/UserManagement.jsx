import { useState } from "react";

const initialForm = {
  userId: "",
  nfcId: "",
  deviceId: ""
};

export default function UserManagement({
  users,
  onAddUser,
  onDeleteUser,
  isLoading,
  isSubmitting
}) {
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState("");

  const handleChange = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    if (!formData.userId || !formData.nfcId || !formData.deviceId) {
      setFormError("Fill in user ID, NFC ID, and device ID before saving.");
      return;
    }

    try {
      await onAddUser({
        userId: formData.userId.trim(),
        nfcId: formData.nfcId.trim(),
        deviceId: formData.deviceId.trim()
      });
      setFormData(initialForm);
    } catch (error) {
      setFormError(error.message || "Unable to add user.");
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">User Registry</p>
          <h3>Trusted identities</h3>
        </div>
        <span className="section-count">{users.length}</span>
      </div>

      <form className="user-form" onSubmit={handleSubmit}>
        <label>
          <span>User ID</span>
          <input
            type="text"
            value={formData.userId}
            onChange={(event) => handleChange("userId", event.target.value)}
            placeholder="EMP-104"
          />
        </label>
        <label>
          <span>NFC ID</span>
          <input
            type="text"
            value={formData.nfcId}
            onChange={(event) => handleChange("nfcId", event.target.value)}
            placeholder="NFC-8A2F1B"
          />
        </label>
        <label>
          <span>Device ID</span>
          <input
            type="text"
            value={formData.deviceId}
            onChange={(event) => handleChange("deviceId", event.target.value)}
            placeholder="BLE-DEVICE-22"
          />
        </label>
        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Add User"}
        </button>
      </form>

      {formError ? <p className="error-text">{formError}</p> : null}

      <div className="users-list">
        {isLoading && users.length === 0 ? (
          <div className="empty-state compact">
            <h4>Loading users</h4>
            <p>The dashboard is syncing your user registry from Firestore.</p>
          </div>
        ) : users.length === 0 ? (
          <div className="empty-state compact">
            <h4>No users configured</h4>
            <p>Add a trusted user to start mapping NFC and BLE identities.</p>
          </div>
        ) : (
          users.map((user) => (
            <article key={user.id} className="user-card">
              <div>
                <h4>{user.userId}</h4>
                <p>NFC: {user.nfcId}</p>
                <p>Device: {user.deviceId}</p>
              </div>
              <button
                type="button"
                className="ghost-danger-button"
                onClick={() => onDeleteUser(user.id)}
              >
                Delete
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
