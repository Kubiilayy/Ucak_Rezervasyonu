import React from 'react';
import { useNavigate } from 'react-router-dom';

const Menu = () => {
  const navigate = useNavigate();
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: 180,
      background: '#f8f8f8',
      borderRight: '1px solid #ddd',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: 40
    }}>
      <table style={{ borderCollapse: 'collapse', width: '90%' }}>
        <tbody>
          <tr>
            <td style={{ border: '1px solid #888', padding: 8, background: '#e0e0e0', textAlign: 'center', cursor: 'pointer' }}
                onClick={() => navigate('/select-ports')}>Reservation</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #888', padding: 8, textAlign: 'center', cursor: 'pointer' }}
                onClick={() => navigate('/pnr-search')}>Pnr Search</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #888', padding: 8, textAlign: 'center', cursor: 'pointer' }}
                onClick={() => navigate('/user-management')}>User Management</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Menu; 