const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.USER_PORT || 3000;

// PostgreSQL Bağlantı Ayarları
// Kendi PostgreSQL şifreni buraya yazabilirsin (örn: 'postgres' veya belirlediğin şifre)
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'kisisel_db',
    password: '1234', // <--- PostgreSQL kurulumunda verdiğin şifreyi buraya yazabilirsin
    port: 5432,
});

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Giriş API Endpoint'i (Veritabanından kontrol eder)
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const query = 'SELECT * FROM kullanicilar WHERE kullanici_adi = $1 AND sifre = $2';
        const result = await pool.query(query, [username, password]);

        if (result.rows.length > 0) {
            res.json({ success: true, message: `Giriş başarılı! Hoş geldin ${username} 🎉 hihihihihi` });
        } else {
            res.json({ success: false, message: 'Hatalı kullanıcı adı veya şifre!' });
        }
    } catch (err) {
        console.error('Veritabanı hatası:', err);
        res.status(500).json({ success: false, message: 'Sunucu veya veritabanı hatası oluştu.' });
    }
});

app.listen(PORT, () => {
    console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});
