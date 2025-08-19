import React from 'react'

interface User {
    id: number;
    name: string;
}

const UsersPage = async () => {

 const res = await fetch(
    "https://jsonplaceholder.typicode.com/users",
{cache: "no-store"
})
const users: User[] = await res.json()
  return (
    <div>
        <h2>Users</h2>  
        <button className="btn btn-primary">Button</button>
        <button
  className="inline-block cursor-pointer rounded-md bg-gray-800 px-4 py-3 text-center text-sm font-semibold uppercase text-white transition duration-200 ease-in-out hover:bg-gray-900">
  Button
</button>
        <p>{new Date().toLocaleTimeString()}</p>
        <ul>{users.map(user => <li key={user.id}>{user.name}</li> )}</ul>
</div>
  )
}

export default UsersPage;
