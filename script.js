// Ambil data dari penyimpanan browser, atau isi data awal jika masih kosong
let produk = JSON.parse(localStorage.getItem('db_produk')) || [
    { id: 1, nama: 'Roti Cokelat', harga: 5000, stok: 10 },
    { id: 2, nama: 'Air Mineral', harga: 3500, stok: 20 }
];

let keranjang = [];

// Fungsi menyimpan perubahan ke browser
function simpanDatabase() {
    localStorage.setItem('db_produk', JSON.stringify(produk));
}

// Menampilkan daftar produk ke layar
function tampilkanProduk() {
    const wadah = document.getElementById('daftarProduk');
    wadah.innerHTML = '';

    produk.forEach((item, index) => {
        wadah.innerHTML += `
            <div class="item-produk">
                <div>
                    <strong>${item.nama}</strong><br>
                    <small>Rp ${item.harga} | Stok: ${item.stok}</small>
                </div>
                <button onclick="masukKeranjang(${index})" ${item.stok <= 0 ? 'disabled' : ''}>
                    ${item.stok <= 0 ? 'Habis' : '+ Beli'}
                </button>
            </div>
        `;
    });
}

// Menambah produk baru
function tambahProduk() {
    const nama = document.getElementById('namaProduk').value;
    const harga = parseInt(document.getElementById('hargaProduk').value);
    const stok = parseInt(document.getElementById('stokProduk').value);

    if (!nama || !harga || !stok) {
        alert('Lengkapi semua kolom produk!');
        return;
    }

    produk.push({ id: Date.now(), nama, harga, stok });
    simpanDatabase();
    tampilkanProduk();

    // Kosongkan input
    document.getElementById('namaProduk').value = '';
    document.getElementById('hargaProduk').value = '';
    document.getElementById('stokProduk').value = '';
}

// Memasukkan barang ke keranjang
function masukKeranjang(index) {
    if (produk[index].stok > 0) {
        produk[index].stok -= 1;
        keranjang.push({ nama: produk[index].nama, harga: produk[index].harga });
        tampilkanProduk();
        tampilkanKeranjang();
    }
}

// Menampilkan isi keranjang dan total harga
function tampilkanKeranjang() {
    const list = document.getElementById('keranjang');
    list.innerHTML = '';
    let total = 0;

    keranjang.forEach(item => {
        total += item.harga;
        list.innerHTML += `<li>${item.nama} - Rp ${item.harga}</li>`;
    });

    document.getElementById('totalHarga').innerText = total;
}

// Proses pembayaran dan pengurangan stok permanen
function prosesBayar() {
    const total = parseInt(document.getElementById('totalHarga').innerText);
    const bayar = parseInt(document.getElementById('uangBayar').value);

    if (total === 0) {
        alert('Keranjang masih kosong!');
        return;
    }
    if (!bayar || bayar < total) {
        alert('Uang pembayaran kurang!');
        return;
    }

    const kembalian = bayar - total;
    simpanDatabase(); // Simpan stok yang sudah berkurang secara permanen

    document.getElementById('infoKembalian').innerHTML = 
        `<strong>Transaksi Berhasil! Kembalian: Rp ${kembalian}</strong>`;
    
    // Reset keranjang
    keranjang = [];
    tampilkanKeranjang();
    document.getElementById('uangBayar').value = '';
}

// Jalankan saat web pertama kali dibuka
tampilkanProduk();