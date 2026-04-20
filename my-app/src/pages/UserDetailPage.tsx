import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { users } from '../shared/mockData/users'

const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const userIndex = users.findIndex(u => u.id === Number(id))
  const user = users[userIndex]

  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")

  if (!user) {
    return (
      <div>
        <h1>User not found</h1>
        <Link to="/users">list of users</Link>
      </div>
    )
  }

  const handleSave = () => {
    users[userIndex] = { ...user, name, email }
    alert("User updated successfully!")
    navigate('/users')
  }

  const handleDelete = () => {
    users.splice(userIndex, 1)
    alert("User deleted successfully!")
    navigate('/users')
  }

  return (
    <div>
      <h1>Edit User</h1>
      <p>ID: {user.id}</p>
      <div>
        <label>
          Name:{" "}
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
        </label>
      </div>
      <div>
        <label>
          Email:{" "}
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </label>
      </div>
      <button onClick={handleSave}>Save Changes</button>
      <button onClick={handleDelete}>Delete User</button>
      <button onClick={() => navigate('/users')}>List of users</button>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  )
}

export default UserDetailPage
