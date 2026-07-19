import { fetchUsers } from "./api/users"
import CreateUserForm from "./components/CreateUserForm";

export default async function App() {
  const users = await fetchUsers()
  
  return (
    <>
      {users.map(user=> {
        return <div>{user.username}</div>
      })}
      <CreateUserForm/>
    </>
  )
}