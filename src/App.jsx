import { fetchUsers } from "./api/users"
import CreateUserForm from "./components/CreateUserForm";

export default async function App() {
  const users = await fetchUsers()
  console.log(1, users);
  return (
    <>
      <h1>Пользователи</h1>

      {users.map(user=> {
        return <div>{user.username}</div>
      })}
      <CreateUserForm/>
    </>
  )
}