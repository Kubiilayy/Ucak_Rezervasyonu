import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SelectPorts = ({ onSearch }) => {
  const [ports, setPorts] = useState([]);
  const [tripType, setTripType] = useState('ONE_WAY');
  const [departurePort, setDeparturePort] = useState('');
  const [arrivalPort, setArrivalPort] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [infantCount, setInfantCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8081/api/ports')
      .then(res => setPorts(res.data))
      .catch(() => setPorts([]));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/avail-flights', {
      state: {
        tripType,
        departurePort,
        arrivalPort,
        departureDate,
        returnDate: tripType === 'ROUND_TRIP' ? returnDate : '',
        adultCount,
        childCount,
        infantCount
      }
    });
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff' }}>
      <h2 style={{ marginBottom: 24 }}>Select Ports</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
          <label><input type="radio" name="tripType" value="ONE_WAY" checked={tripType === 'ONE_WAY'} onChange={() => setTripType('ONE_WAY')} /> ONE WAY</label>
          <label><input type="radio" name="tripType" value="ROUND_TRIP" checked={tripType === 'ROUND_TRIP'} onChange={() => setTripType('ROUND_TRIP')} /> ROUND TRIP</label>
        </div>
        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <label>Departure Port</label>
            <select value={departurePort} onChange={e => setDeparturePort(e.target.value)} required style={{ width: '100%' }}>
              <option value="">Select</option>
              {ports.map(port => <option key={port.id} value={port.code}>{port.code} - {port.name}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label>Arrival Port</label>
            <select value={arrivalPort} onChange={e => setArrivalPort(e.target.value)} required style={{ width: '100%' }}>
              <option value="">Select</option>
              {ports.map(port => <option key={port.id} value={port.code}>{port.code} - {port.name}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Departure Date</label>
          <input type="date" value={departureDate} onChange={e => setDepartureDate(e.target.value)} required style={{ width: '100%' }} />
        </div>
        {tripType === 'ROUND_TRIP' && (
          <div style={{ marginBottom: 16 }}>
            <label>Return Date</label>
            <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} required style={{ width: '100%' }} />
          </div>
        )}
        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <label>Adult Count</label>
            <input type="number" min={1} value={adultCount} onChange={e => setAdultCount(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Child Count</label>
            <input type="number" min={0} value={childCount} onChange={e => setChildCount(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Infant Count</label>
            <input type="number" min={0} value={infantCount} onChange={e => setInfantCount(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
        </div>
        <button type="submit" style={{ width: '100%', padding: 10, fontWeight: 'bold' }}>Sorgula</button>
      </form>
    </div>
  );
};

export default SelectPorts; 