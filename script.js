// Soal nomor 1
let saldoTabungan = 100000;
let jumlahPenarikan = 50000;

if (jumlahPenarikan > saldoTabungan) {
    // 1. Cek saldo dulu: jika kurang, langsung stop di sini
    console.log("Mohon maaf saldo anda tidak mencukupi");
} else if (jumlahPenarikan % 50000 !== 0) {
    // 2. Jika saldo cukup, baru cek apakah kelipatan 50.000
    console.log("Nominal harus kelipatan Rp50.000");
} else {
    // 3. Jika lolos kedua syarat di atas, transaksi berhasil
    let sisaSaldo = saldoTabungan - jumlahPenarikan;
    console.log(`Penarikan berhasil! sisa saldo anda Rp${sisaSaldo.toLocaleString('en-US')}`);
}

// Soal nomor 2
let jadwalHalaqah = "Rabu"
let kegiatan = ""

switch(jadwalHalaqah) {
    case "Senin":
        kegiatan = 'Tahsin';
        break;

    case "Selasa":
        kegiatan = 'Tahfidz';
        break;

    case "Rabu":
        kegiatan = 'Kajian Kitab';
        break;

    case "Kamis":
        kegiatan = "Muroja'ah";
        break;

    case "Jumat":
        kegiatan = 'Libur Halaqah (kegiatan bebas)';
        break;

    case "Sabtu":
    case "Minggu":
        kegiatan = `Halaqah Gabungan`;
        break;

    default:
        kegiatan = "Nama hari tidak dikenali";
}

if (kegiatan === "Nama hari tidak dikenali") {
    console.log(kegiatan)
} else {
    console.log(`Hari: ${jadwalHalaqah}\nKegiatan: ${kegiatan}`)
}

// Soal nomor 3
let totalBelanja = 80000;

if (totalBelanja >= 200000) {
    let totalBayar = totalBelanja - (totalBelanja * 0.2)
    console.log (`Total yang harus kamu bayar Rp${totalBayar.toLocaleString('en-US')}`)
} else if (totalBelanja >= 100000 ) {
    let totalBayar = totalBelanja - (totalBelanja * 0.1)
    console.log (`Total yang harus kamu bayar Rp${totalBayar.toLocaleString('en-US')}`)
} else if (totalBelanja >= 50000) {
    let totalBayar = totalBelanja - (totalBelanja * 0.05)
    console.log (`Total yang harus kamu bayar Rp${totalBayar.toLocaleString('en-US')}`)
} else {
    let totalBayar = totalBelanja;
    console.log(`Total yang harus kamu bayar Rp${totalBayar.toLocaleString('en-US')}`);
}

// Soal nomor 4
let namaCalonSantri = ""; 
let namaWali = "Bapak Ahmad"; 
let nomorTelepon = 0; 

if (!namaCalonSantri) {
    console.log('Error: Nama calon santri wajib di isi')
} else if (!namaWali) {
    console.log(`Error: Nama wali wajib di isi`)
} else if (!nomorTelepon) {
    console.log('Error: Nomor telepon wajib di isi')
} else {
    console.log(`Pendaftaran ${namaCalonSantri} berhasil diproses.`);
}

// Soal nomor 5
let usiaSantriBaru = 12;
let nilaiSantriBaru = 90;
let kategoriKelas = "";
let kelas = "";

if (usiaSantriBaru < 12) {
    console.log("Santri masuk kelas Persiapan");
} else {
    if (nilaiSantriBaru >= 90) {
        kategoriKelas = "A";
    } else if (nilaiSantriBaru >= 80) {
        kategoriKelas = "B";
    } else if (nilaiSantriBaru >= 70) {
        kategoriKelas = "C";
    } else {
        kategoriKelas = "D";
    }

switch (kategoriKelas) {
    case "A":
        kelas = "Kelas Tahfidz Lanjutan";
        break;
    case "B":
        kelas = "Kelas Tahfidz Reguler";
        break;
    case "C":
        kelas = "Kelas Tahsin Lanjutan";
        break;
    default:
        kelas = "Kelas Tahsin Dasar";
        break;
}
console.log(`Santri masuk kelas ${kategoriKelas}: ${kelas}`);

}