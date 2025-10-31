import React from 'react'

function UserProfile({user }) {
    if (!user) return <div>Chargement...</div>;
    
   return (
   <div>
      <h2>Profil de : {user.name}</h2>
      <p>Âge : {user.age}</p>
    </div>

  )
}

export default UserProfile
