import { useSelector } from "react-redux";
import { selectAllUsers } from "../slices/userSlice.js";

const UserList = () => {
  const users = useSelector(selectAllUsers);

  const renderedUsers = users.map((user) => (
    <li key={user.id} style={{ marginBottom: "10px" }}>
      <strong>{user.name}</strong> - {user.email}
    </li>
  ));

  return (
    <section
      style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <h2>User List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>{renderedUsers}</ul>
    </section>
  );
};

export default UserList;
