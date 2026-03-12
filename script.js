const themeData = {
    steakhouse: {
        title: "STEAKHOUSE PREMIER",
        heroT: "The Juiciest Wagyu in Town",
        heroD: "Panggang sempurna dengan kayu ek untuk aroma tak terlupakan.",
        btn: "Reservasi Meja",
        actionT: "Booking Meja Anda",
        actionContent: "<form><input type='text' placeholder='Nama'><input type='date'><button class='btn'>Cek Ketersediaan</button></form>",
        items: [
            {n: "T-Bone Special", p: "Rp 450k", img: "https://images.unsplash.com/photo-1546241072-48010ad2862c?w=400"},
            {n: "Ribeye Wagyu", p: "Rp 750k", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=400"}
        ]
    },
    bakery: {
        title: "PASTRY HEAVEN",
        heroT: "Kehangatan di Setiap Gigitan",
        heroD: "Roti segar dari oven setiap jam 6 pagi.",
        btn: "Lihat Katalog",
        actionT: "Pesan Untuk Acara",
        actionContent: "<p>Hubungi WhatsApp kami untuk pesanan khusus ulang tahun.</p><button class='btn'>Chat Sekarang</button>",
        items: [
            {n: "Croissant Butter", p: "Rp 25k", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400"},
            {n: "Sourdough", p: "Rp 45k", img: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400"}
        ]
    },
    "diet-plan": {
        title: "HEALTHY CATERING",
        heroT: "Makan Enak, Badan Ideal",
        heroD: "Nutrisi dihitung tepat oleh ahli gizi profesional.",
        btn: "Pilih Paket",
        actionT: "Harga Langganan Mingguan",
        actionContent: "<table><tr><th>Paket</th><th>Harga</th></tr><tr><td>Weight Loss</td><td>Rp 500k</td></tr><tr><td>Muscle Gain</td><td>Rp 700k</td></tr></table>",
        items: [
            {n: "Salmon Quinoa", p: "450 Cal", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400"},
            {n: "Chicken Avocado", p: "380 Cal", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"}
        ]
    }
    // Tambahkan data untuk 5 niche lainnya di sini sesuai pola di atas
};

function initTheme() {
    const bodyClass = document.body.className;
    const data = themeData[bodyClass];

    if (data) {
        document.querySelector('.logo').innerHTML = `${data.title.split(' ')[0]} <span>${data.title.split(' ')[1] || ''}</span>`;
        document.getElementById('hero-title').innerText = data.heroT;
        document.getElementById('hero-desc').innerText = data.heroD;
        document.getElementById('hero-btn').innerText = data.btn;
        document.getElementById('action-title').innerText = data.actionT;
        document.getElementById('dynamic-action').innerHTML = data.actionContent;

        let cards = "";
        data.items.forEach(item => {
            cards += `
                <div class="card">
                    <img src="${item.img}" alt="${item.n}">
                    <h3>${item.n}</h3>
                    <p>${item.p}</p>
                </div>
            `;
        });
        document.getElementById('grid-content').innerHTML = cards;
    }
}

window.onload = initTheme;