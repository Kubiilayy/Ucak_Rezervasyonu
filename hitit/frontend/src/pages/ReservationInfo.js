import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ReservationInfo = () => {
    const location = useLocation();
    const navigate = useNavigate();
    // location.state'ten pnr'yi ayrıştırıyoruz.
    // Diğer bilgiler başlangıçta kullanılmayacak, zira hepsi backend'den çekilecek rezervasyon objesinden alınacak.
    const { pnr } = location.state || {};

    const [status, setStatus] = useState('TICKETED'); // Varsayılan bir başlangıç durumu, backend'den gelen veriyle güncellenecek
    const [loading, setLoading] = useState(true); // Veri yükleniyor mu durumu
    const [error, setError] = useState(''); // Hata mesajı
    const [reservation, setReservation] = useState(null); // Backend'den çekilen tüm rezervasyon objesi

    // Bileşen yüklendiğinde veya PNR değiştiğinde rezervasyon bilgilerini çeker
    useEffect(() => {
        const fetchReservationDetails = async () => {
            if (!pnr) {
                setLoading(false);
                setError('PNR bilgisi eksik. Lütfen geçerli bir PNR ile bu sayfaya gelin.');
                return;
            }

            setLoading(true); // Yeni bir çekme işlemi başladığında yükleme durumunu aktif et
            setError(''); // Önceki hataları temizle

            try {
                // Backend API'sinden PNR'ye göre rezervasyon bilgilerini çek
                const res = await axios.get(`http://localhost:8081/api/reservations/pnr/${pnr}`);
                setReservation(res.data); // Çekilen rezervasyon objesini state'e kaydet
                setStatus(res.data.status); // Rezervasyon objesindeki 'status' değerini alıp kendi state'imize kaydet
            } catch (err) {
                console.error('Rezervasyon bilgileri çekilirken hata oluştu:', err);
                setError('Rezervasyon bilgileri yüklenemedi. Lütfen PNR numarasını kontrol edin veya daha sonra tekrar deneyin.');
                setReservation(null); // Hata durumunda rezervasyon objesini temizle
                setStatus('BILINMIYOR'); // Hata durumunda durumu "BILINMIYOR" olarak ayarla
            } finally {
                setLoading(false); // Yükleme işlemi tamamlandı
            }
        };

        fetchReservationDetails();
    }, [pnr]); // Bağımlılık dizisine pnr'yi ekliyoruz ki pnr değiştiğinde tekrar çekilsin

    // Rezervasyonu iptal etme işlemi
    const handleCancel = () => {
        // İyimser UI güncellemesi: Kullanıcıya hemen iptal edilmiş gibi göster
        setStatus('CANCELED');
        setError(''); // İptal denemeden önce önceki hataları temizle

        axios.put(`http://localhost:8081/api/reservations/cancel/${pnr}`)
            .then(() => {
                // Backend'den başarılı yanıt geldi, UI zaten güncellendi. Ek işlem gerekmiyor.
                // İsterseniz burada bir başarı mesajı gösterebilirsiniz.
                console.log('Rezervasyon başarıyla iptal edildi.');
            })
            .catch((err) => {
                console.error('Rezervasyon iptal edilemedi:', err);
                setError('Rezervasyon iptal edilemedi! Lütfen tekrar deneyin.');
                // İptal işlemi backend'de başarısız olursa, durumu tekrar backend'den çekerek UI'yi senkronize et
                // Veya bilinen son duruma geri dönebilirsiniz.
                // Burada durumu backend'den tekrar çekmeyi tercih ediyoruz.
                axios.get(`http://localhost:8081/api/reservations/pnr/${pnr}`)
                    .then(res => setStatus(res.data.status))
                    .catch(refetchErr => console.error('İptal sonrası durum güncellenirken hata oluştu:', refetchErr));
            });
    };

    // "Devam Et" butonuna basıldığında yapılacak işlem
    const handleOk = () => {
        navigate('/select-ports'); // Başka bir sayfaya yönlendir
    };

    // Yükleme durumunda gösterilecek içerik
    if (loading) {
        return (
            <div style={{ maxWidth: 600, margin: '40px auto', padding: 32, textAlign: 'center' }}>
                <h2>Rezervasyon Bilgileri Yükleniyor...</h2>
                <p>Lütfen bekleyiniz.</p>
            </div>
        );
    }

    // Hata durumunda gösterilecek içerik
    if (error) {
        return (
            <div style={{ maxWidth: 600, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff', color: 'red', textAlign: 'center' }}>
                <h2>Hata Oluştu!</h2>
                <p>{error}</p>
                <button onClick={() => navigate('/')} style={{ padding: '10px 20px', marginTop: 20, background: '#2196f3', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Ana Sayfaya Dön</button>
            </div>
        );
    }

    // Eğer PNR var ama rezervasyon çekilemediyse (örneğin PNR geçersizse)
    if (!reservation) {
        return (
            <div style={{ maxWidth: 600, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff', textAlign: 'center' }}>
                <h2>Rezervasyon Bulunamadı</h2>
                <p>Belirtilen PNR numarasına ({pnr}) ait bir rezervasyon bulunamadı.</p>
                <button onClick={() => navigate('/')} style={{ padding: '10px 20px', marginTop: 20, background: '#2196f3', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Ana Sayfaya Dön</button>
            </div>
        );
    }

    // Rezervasyon bilgileri başarıyla çekildiğinde gösterilecek ana içerik
    return (
        <div style={{ maxWidth: 600, margin: '40px auto', padding: 32, border: '1px solid #ccc', borderRadius: 12, background: '#fff' }}>
            <h2>Rezervasyon Özeti</h2>
            {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>} {/* Hata mesajını burada da göster */}
            <div style={{ marginBottom: 16 }}><b>PNR NO:</b> {reservation.pnr}</div>
            <div style={{ marginBottom: 16 }}>
                <b>Yolcu Bilgileri:</b><br />
                {/* Reservation objesindeki passengers dizisini kontrol ediyoruz */}
                {reservation.passengers && reservation.passengers.length > 0 ? (
                    reservation.passengers.map((p, idx) => (
                        <div key={idx} style={{ marginBottom: 4 }}>
                            {p.firstName} {p.lastName} | {p.birthDate} | {p.gender} | {p.type}
                        </div>
                    ))
                ) : (
                    <div>Yolcu bilgisi bulunamadı.</div>
                )}
            </div>
            <div style={{ marginBottom: 16 }}>
                <b>Gidiş Uçuşu:</b><br />
                {/* Reservation objesindeki flight bilgisini kontrol ediyoruz */}
                {reservation.flight && (
                    <span>{reservation.flight.flightNo} {reservation.flight.fromPort} - {reservation.flight.toPort} {reservation.flight.date} <b>Kabin:</b> {reservation.flight.cabin}</span>
                )}
            </div>
            {/* Dönüş uçuşu varsa göster */}
            {reservation.returnFlight && (
                <div style={{ marginBottom: 16 }}>
                    <b>Dönüş Uçuşu:</b><br />
                    {reservation.returnFlight.flightNo} {reservation.returnFlight.fromPort} - {reservation.returnFlight.toPort} {reservation.returnFlight.date} <b>Kabin:</b> {reservation.returnFlight.cabin}
                </div>
            )}
            <div style={{ marginBottom: 16 }}>
                {/* Ödeme tipi ve toplam tutarı reservation objesinden alıyoruz */}
                <b>Ödeme Tipi:</b> {reservation.paymentType || 'CASH'}<br />
                <b>Toplam Tutar:</b> {reservation.totalPayment} USD<br />
                <b>Durum:</b> {status} {/* Durumu 'status' state'inden alıyoruz, bu state backend'den gelen veriye göre güncelleniyor */}
            </div>
            <button
                onClick={handleCancel}
                disabled={status === 'CANCELED'} // Durum 'CANCELED' ise butonu pasif yap
                style={{
                    width: '100%',
                    padding: 10,
                    fontWeight: 'bold',
                    background: status === 'CANCELED' ? '#ccc' : '#f44336', // Duruma göre arka plan rengi
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    marginBottom: 12,
                    cursor: status === 'CANCELED' ? 'not-allowed' : 'pointer' // Pasifken fare imleci
                }}
            >
                Rezervasyonu İptal Et
            </button>
            <button onClick={handleOk} style={{ width: '100%', padding: 10, fontWeight: 'bold', background: '#2196f3', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Devam Et</button>
        </div>
    );
};

export default ReservationInfo;