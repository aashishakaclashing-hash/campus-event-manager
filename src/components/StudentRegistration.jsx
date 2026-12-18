import { useState } from "react";
import { useAuth } from "../AuthContext";
import { registerStudent } from "../services/studentService";

function StudentRegistration({ onRegistered }) {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    rollNumber: "",
    branch: "",
    email: user?.email || ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.name.trim() ||
        !formData.rollNumber.trim() ||
        !formData.branch.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      await registerStudent(user.uid, {
        name: formData.name.trim(),
        rollNumber: formData.rollNumber.trim(),
        branch: formData.branch.trim(),
        email: user.email
      });

      onRegistered();
    } catch (error) {
      console.error("Registration Error:", error);
      setError(error.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Student Registration</h2>
      <p>Register once to get your digital event pass.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Roll Number</label>
          <input
            type="text"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Branch</label>
          <input
            type="text"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            placeholder="e.g. CSE"
            required
          />
        </div>

        <div>
          <label>Google Account Email</label>
          <input
            type="email"
            value={formData.email}
            disabled
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register for Event"}
        </button>
      </form>
    </div>
  );
}

export default StudentRegistration;