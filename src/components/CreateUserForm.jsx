import { createUser } from '../api/users';
import { refreshPage } from '../core/router';

export default function CreateUserForm() {
  const submitUser = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const data = {
      username: formData.get('username'),
    };

    const result = await createUser(data);
    refreshPage()
  };

  return <form class="form" onSubmit={(e) => submitUser(e)}>
      <h3>Создать пользователя</h3>
      
      <div class="form-group">
        <label for="username">Имя пользователя</label>
        <input type="text" id="username" name="username" placeholder="Введите имя" required />
      </div>
      
      <button type="submit">Создать</button>
    </form>;
};