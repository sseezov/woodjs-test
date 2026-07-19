import { createUser } from '../api/users';
import { refreshPage } from '../core/router';

export default function CreateUserForm() {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const data = {
      username: formData.get('username'),
      email: formData.get('email'),
      password: formData.get('password'),
      role: formData.get('role'),
    };

    const result = await createUser(data);
    refreshPage()
  };

  return `
    <form class="form" onsubmit="window._submitHandler(event)">
      <h3>Создать пользователя</h3>
      
      <div class="form-group">
        <label for="username">Имя пользователя</label>
        <input type="text" id="username" name="username" placeholder="Введите имя" required />
      </div>
      
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" placeholder="Введите email" required />
      </div>
      
      <div class="form-group">
        <label for="password">Пароль</label>
        <input type="password" id="password" name="password" placeholder="Введите пароль" required minlength="6" />
      </div>
      
      <div class="form-group">
        <label for="role">Роль</label>
        <select id="role" name="role">
          <option value="user">Пользователь</option>
          <option value="admin">Администратор</option>
        </select>
      </div>
      
      <button type="submit">Создать</button>
    </form>
  `;
}

// Навешиваем обработчик отдельно
document.addEventListener('submit', (e) => {
  if (e.target.closest('.form')) {
    e.preventDefault();
    // обработка
  }
});