import React from 'react'

function UserList({users, onSelectUser }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id} onClick={() => onSelectUser(user.id)}>
          {user.name}
        </li>
      ))}
    </ul>

  )
}

export default UserList
