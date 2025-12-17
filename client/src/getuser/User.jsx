import { useEffect, useState } from "react";
import "./user.css";
import axios from "axios";

function User() {
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "", 
  });

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/user");
      setUsers(response.data);
    } catch (error) {
      console.log("Error while fetching data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const Change = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const addUser = async () => {
    try {
      await axios.post("http://localhost:8000/api/user", formData); // ✅ שולח נתונים + URL תקין
      setFormData({ name: "", email: "", address: "" });
      fetchData();
    } catch (error) {
      console.log("Error while adding user", error);
    }
  };

  return (
    <div className="userTable">
      <div className="userForm">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={Change}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={Change}
        />

        <input
          type="text"
          name="address" 
          placeholder="Address"
          value={formData.address} 
          onChange={Change}
        />

        <button type="button" className="btn btn-primary" onClick={addUser}>
          Add User
        </button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">Number</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Address</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user._id || index}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default User;
