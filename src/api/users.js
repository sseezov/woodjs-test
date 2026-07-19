async function fetchUsers() {
  try {
    const response = await fetch('/apiv1/users');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Fetch users error:', error);
    return [];
  }
}

async function fetchUserById(id) {
  try {
    const response = await fetch(`/apiv1/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Fetch user error:', error);
    return null;
  }
}

async function createUser(data) {
  try {
    const response = await fetch('/apiv1/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Create user error:', error);
    return null;
  }
}

async function updateUser(id, data) {
  try {
    const response = await fetch(`/apiv1/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Update user error:', error);
    return null;
  }
}

async function deleteUser(id) {
  try {
    const response = await fetch(`/apiv1/users/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Delete user error:', error);
    return null;
  }
}

export { fetchUsers, fetchUserById, createUser, updateUser, deleteUser };