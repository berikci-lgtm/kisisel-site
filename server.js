const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// PostgreSQL Bağlantı Ayarları (Supabase + SSL desteği)
const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:Ber!1213S!opQQ@db.cahiflzbxcfzzzdlmqmp.supabase.co:5432/postgres',
    ssl: {
        rejectUnauthorized: false
    }
});

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Giriş API Endpoint'i (Supabase PostgreSQL veritabanından kontrol eder)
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
