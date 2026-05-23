function hitungTotal() {
    // Mengambil nilai input dari HTML
    const harga = parseFloat(document.getElementById('harga').value) || 0;
    const jumlah = parseInt(document.getElementById('jumlah').value) || 0;
    const diskon = parseFloat(document.getElementById('diskon').value) || 0;

    // Rumus hitung total awal dan potongan diskon
    const totalAwal = harga * jumlah;
    const potongan = totalAwal * (diskon / 100);
    const totalAkhir = totalAwal - potongan;

    // Menampilkan hasil ke layar HTML dengan format mata uang rupiah
    document.getElementById('totalBelanja').innerText = "Rp " + totalAkhir.toLocaleString('id-ID');
}
