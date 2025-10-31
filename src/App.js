import React, {useState} from "react";
import UserProfile from "./UserProfile";
import UserList from "./UserList";


function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'KONE', age: 25 },
    { id: 2, name: 'Hassane', age: 30 },
  ]);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const handleSelectUser = (id) => {
    // BUG : id est passé comme chaîne au lieu de nombre
    setSelectedUserId(id);
  };

  const selectedUser = users.find(user => user.id === selectedUserId);

  return (
    <div>
      <h1>User Dashboard</h1>
      <UserList users={users} onSelectUser={handleSelectUser} />
      {selectedUser && <UserProfile user={selectedUser} />}

    </div>
  );
}

export default App;
