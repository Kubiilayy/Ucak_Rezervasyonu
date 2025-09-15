import React, { useState } from 'react';
import axios from 'axios';

const UserManagement = () => {
  const [addUser, setAddUser] = useState({ username: '', password: '', password2: '' });
  const [deleteUser, setDeleteUser] = useState('');
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleteSuccess, setDeleteSuccess] = useState('');

  const handleAddChange = e => {
    setAddUser({ ...addUser, [e.target.name]: e.target.value });
    setAddError('');
    setAddSuccess('');
  };

  const handleDeleteChange = e => {
    setDeleteUser(e.target.value);
    setDeleteError('');
    setDeleteSuccess('');
  };

  const handleAddUser = async e => {
    e.preventDefault();
    setAddError('');
    setAddSuccess('');
    if (!addUser.username || !addUser.password || !addUser.password2) {
      setAddError('Tüm alanları doldurun!');
      return;
    }
    if (addUser.password !== addUser.password2) {
      setAddError('Şifreler eşleşmiyor!');
      return;
    }
    try {
      await axios.post('http://localhost:8081/api/auth/register', {
        username: addUser.username,
        password: addUser.password
      });
      setAddSuccess('Kullanıcı eklendi!');
      setAddUser({ username: '', password: '', password2: '' });
    } catch (err) {
      setAddError('Kullanıcı eklenemedi!');
    }
  };

  const handleDeleteUser = async e => {
    e.preventDefault();
    setDeleteError('');
    setDeleteSuccess('');
    if (!deleteUser) {
      setDeleteError('Kullanıcı adı girin!');
      return;
    }
    try {
      await axios.delete(`http://localhost:8081/api/auth/delete/${deleteUser}`);
      setDeleteSuccess('Kullanıcı silindi!');
      setDeleteUser('');
    } catch (err) {
      setDeleteError('Kullanıcı silinemedi!');
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ marginLeft: 60, minWidth: 350 }}>
        <form onSubmit={handleAddUser} style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
            <label style={{ width: 100 }}>Kullanıcı Adı :</label>
            <input
              type="text"
              name="username"
              value={addUser.username}
              onChange={handleAddChange}
              style={{ padding: 6, fontSize: 16, flex: 1 }}
              required
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
            <label style={{ width: 100 }}>Şifre :</label>
            <input
              type="password"
              name="password"
              value={addUser.password}
              onChange={handleAddChange}
              style={{ padding: 6, fontSize: 16, flex: 1 }}
              required
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
            <label style={{ width: 100 }}>Şifre (Tekrar) :</label>
            <input
              type="password"
              name="password2"
              value={addUser.password2}
              onChange={handleAddChange}
              style={{ padding: 6, fontSize: 16, flex: 1 }}
              required
            />
          </div>
          <button type="submit" style={{ padding: '6px 18px', fontWeight: 'bold', width: '100%' }}>Kullanıcı Ekle</button>
          {addError && <div style={{ color: 'red', marginTop: 8 }}>{addError}</div>}
          {addSuccess && <div style={{ color: 'green', marginTop: 8 }}>{addSuccess}</div>}
        </form>
        <form onSubmit={handleDeleteUser}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
            <label style={{ width: 100 }}>Kullanıcı Adı :</label>
            <input
              type="text"
              value={deleteUser}
              onChange={handleDeleteChange}
              style={{ padding: 6, fontSize: 16, flex: 1 }}
              required
            />
          </div>
          <button type="submit" style={{ padding: '6px 18px', fontWeight: 'bold', width: '100%' }}>Kullanıcı Sil</button>
          {deleteError && <div style={{ color: 'red', marginTop: 8 }}>{deleteError}</div>}
          {deleteSuccess && <div style={{ color: 'green', marginTop: 8 }}>{deleteSuccess}</div>}
        </form>
      </div>
    </div>
  );
};

export default UserManagement; 