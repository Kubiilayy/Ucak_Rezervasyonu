import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PnrSearch = () => {
  const [pnr, setPnr] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    if (!pnr) return;
    try {
      const res = await axios.get(`http://localhost:8081/api/reservations/pnr/${pnr}`);
      const data = res.data;
      navigate('/reservation-info', {
        state: {
          pnr: data.pnr,
          flight: {
            flightNo: data.flightNo,
            fromPort: data.departurePort,
            toPort: data.arrivalPort,
            date: data.departureDate,
            cabin: data.cabin,
            price: data.price
          },
          passengers: [{
            firstName: data.passengerName ? data.passengerName.split(' ')[0] : '',
            lastName: data.passengerName ? data.passengerName.split(' ').slice(1).join(' ') : '',
            birthDate: '',
            gender: '',
            passportNo: '',
            nationalityNo: '',
            telNo: '',
            email: ''
          }],
          paymentType: data.paymentType || 'CASH',
          totalPayment: data.totalPayment,
          fromSearch: true
        }
      });
    } catch (err) {
      setError('Rezervasyon bulunamadı!');
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 60 }}>
        <label htmlFor="pnr" style={{ fontWeight: 'bold' }}>PNR NO :</label>
        <input
          id="pnr"
          type="text"
          value={pnr}
          onChange={e => setPnr(e.target.value)}
          style={{ padding: 6, fontSize: 16, width: 180 }}
          required
        />
        <button type="submit" style={{ padding: '6px 18px', fontWeight: 'bold' }}>Sorgula</button>
        {error && <span style={{ color: 'red', marginLeft: 16 }}>{error}</span>}
      </form>
    </div>
  );
};

export default PnrSearch; 