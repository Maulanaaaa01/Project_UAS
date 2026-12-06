
import * as readlineSync from "readline-sync";

// STRUKTUR DATA
interface Pengeluaran {
    ID: number;
    Nama: string;
    Jenis: string;
    Jml: number;
}

// ARRAY PENYIMPANAN
let daftarPengeluaran: Pengeluaran[] = [
    { ID: 1, Nama: "Makan Siang", Jenis: "Makanan", Jml: 15000 },
    { ID: 2, Nama: "Bensin Motor", Jenis: "Transportasi", Jml: 20000 },
    { ID: 3, Nama: "Buku Kuliah", Jenis: "Pendidikan", Jml: 45000 },
    { ID: 4, Nama: "Kopi", Jenis: "Makanan", Jml: 12000 },
    { ID: 5, Nama: "Pulsa", Jenis: "Kebutuhan", Jml: 25000 }
];

// MENU UTAMA
function main(): void {
    let berjalan: boolean = true;

    while (true) {
        console.log("\n========== EXPENSE TRACKER ==========");
        console.log("1. Tambah pengeluaran");
        console.log("2. Lihat Semua pengeluaran");
        console.log("3. Detail pengeluaran");
        console.log("4. Ubah pengeluaran");
        console.log("5. Hapus pengeluaran");
        console.log("6. Cari Pengeluaran");
        console.log("7. Ringkasan pengeluaran");
        console.log("8. Keluar");
        console.log("=====================================");

        const pilihan = readlineSync.question("Masukkan pilihan (1-8): ");

        if (!/^[1-8]$/.test(pilihan)) {
            console.log("Pilihan harus berupa angka 1-8!");
            continue;
        }

        switch (Number(pilihan)) {
            case 1:
                tambahPengeluaran();
                break;
            case 2:
                lihatPengeluaran();                 
                break;
            case 3:
                detailPengeluaran();                              
                break;
            case 4:               
                ubahPengeluaran();                                
                break;
            case 5:
                hapusPengeluaran();                                 
                break;
            case 6:
                filterPengeluaran();
                break;
            case 7:
                ringkasanPengeluaran()
                break;
            case 8:
                berjalan = false;
                console.log("Terima kasih telah menggunakan Expense Tracker!");
                return;
            default:
                console.log("Menu tidak tersedia!");
                break;
        }
    }
}

// 2. FUNGSI VALIDASI

// Memeriksa apakah jumlah pengeluaran merupakan angka positif yang valid.
function validasiJumlah(input: string): boolean {
    const angka: number = Number(input);

    if (input.trim() === "" || !Number.isFinite(angka)) {
        return false;
    }

    if (angka <= 0 || angka > 1000000000) {
        return false;
    }

    return true;
}

// Memeriksa apakah ID merupakan bilangan bulat positif.
function validasiID(input: string): boolean {
    const angka: number = Number(input);

    if (input.trim() === "" || !Number.isFinite(angka)) {
        return false;
    }

    if (angka <= 0 || angka % 1 !== 0) {
        return false;
    }

    return true;
}

// Meminta input nama atau kategori sampai pengguna memasukkan teks yang valid.
function mintaTeks(pesan: string): string {
    let hasil: string = "";

    while (hasil.trim() === "") {
        hasil = readlineSync.question(pesan);

        if (hasil.trim() === "") {
            console.log("Input tidak boleh kosong!");
        }
    }

    return hasil.trim();
}

// Meminta input jumlah sampai pengguna memasukkan angka yang valid.
function mintaJumlah(pesan: string): number {
    let input: string = "";

    while (!validasiJumlah(input)) {
        input = readlineSync.question(pesan);

        if (!validasiJumlah(input)) {
            console.log("Jumlah harus berupa angka positif yang valid!");
        }
    }

    return Number(input);
}


// 3. FUNGSI PENCARIAN DATA

// Mencari satu data pengeluaran berdasarkan ID
function cariByID(id: number): Pengeluaran | undefined {
    return daftarPengeluaran.find(
        (pengeluaran) => pengeluaran.ID === id
    );
}

// Mencari data berdasarkan kata kunci dan kategori
// kata kunci dapat ditemukan pada nama maupun jenis pengeluaran
// kategori kosong berarti pengguna tidak menerapkam filter kategori
function caripengeluaran(
    keywoard: string,
    kategori: string
): Pengeluaran[] {
    const hasil:Pengeluaran[] = daftarPengeluaran.filter((pengeluaran) => {
        const namaCocok: boolean = pengeluaran.Nama
            .toLowerCase()
            .includes(keywoard.toLowerCase());
        
        const jenisCocok: boolean = pengeluaran.Jenis
            .toLowerCase()
            .includes(keywoard.toLowerCase());

        const kategoriCocok: boolean =
            kategori.trim() === "" ||
            pengeluaran.Jenis.toLowerCase() === kategori.toLowerCase();
        
        return (namaCocok || jenisCocok) && kategoriCocok;

    });

    return hasil;
}
// 4. FUNGSI PERHITUNGAN

//Menghitung total pengeluaran menggunakan perulanggan for.

function hitungTotal(data: Pengeluaran[]): number {
    // Menyiapkan variabel untuk menampung total.
    let total: number = 0;

    // Mengambil setiapdata pengeluaran dari array.
    for (const pengeluaran of data) {
        total+=pengeluaran.Jml;
    } 
    
    //mengambil hasil perhitungan
    return total;
}


// Menghitung rata rata pengeluaran.
function hitungRataRata(data: Pengeluaran[]): number {
    if (data.length === 0) {
        return 0;
    }
    
    let rataRata: number = hitungTotal(data);
    
    rataRata /= data.length;

    return rataRata;
}  


// Mengubah angka menjadi format mata uang rupiah.
function formatRupiah(angka: number): string {
    return "Rp" + angka.toLocaleString("id-ID");
}

// 5.Fitur Create

// Menambahkan data pengeluaran baru  ke dalam array.
function tambahPengeluaran(): void {
    console.log("\n===== TAMBAH PENGELUARAN =====");

    const nama : string = mintaTeks("Nama pengeluaran: ");
    const jenis : string = mintaTeks("Kategori        : ");
    const jml : number = Number(mintaJumlah("Jumlah        : Rp"))
    ;

    // Membuat ID baru berdasarkan ID terbesar yang tersedia.
    let idBaru: number = 1;

    for (const pengeluaran of daftarPengeluaran) {
        if (pengeluaran.ID >= idBaru) {
            idBaru = pengeluaran.ID + 1;
        }
    }

    // Membentuk objek pengeluaran baru.
    const pengeluaranBaru: Pengeluaran = {
        ID: idBaru,
        Nama: nama,
        Jenis: jenis,
        Jml: jml
    };

    //Menyimpan objek ke dalam array.
    daftarPengeluaran.push(pengeluaranBaru);

    console.log("\nPengeluaran berhasil ditambahkan!");
    console.log(`ID Pengeluaran : ${idBaru}`);
}


// 6. FITUR READ

// Menampilkan seluruh data pengeluaran.
function lihatPengeluaran(): void {
    console.log("\n===== DAFTAR PENGELUARAN =====");

    // Memeriksa apakah array masih kosong.
    if (daftarPengeluaran.length === 0) {
        console.log("Belum ada data pengeluaran!");
        return;
    }

    // Menampilkan data menggunakan perulangan for...of.
    console.log("-----------------------------------------------");
    console.log("ID\tNama\t\tKategori\tJumlah");
    console.log("-----------------------------------------------");

    for (const pengeluaran of daftarPengeluaran) {
        console.log(
            `${pengeluaran.ID}\t${pengeluaran.Nama}\t\t${pengeluaran.Jenis}\t\t${formatRupiah(pengeluaran.Jml)}`
        );
    }

    console.log("-----------------------------------------------");
    console.log(`Jumlah transaksi: ${daftarPengeluaran.length}`);
}

function detailPengeluaran(): void {
    console.log("\n===== DETAIL PENGELUARAN =====");

    if (daftarPengeluaran.length === 0) {
        console.log("Belum ada data pengeluaran!");
        return;
    }

    const inputID: string = readlineSync.question("Masukkan ID: ");

    if (!validasiID(inputID)) {
        console.log("ID tidak valid!");
        return;
    }

    const pengeluaran: Pengeluaran | undefined =
        cariByID(Number(inputID));

    if (pengeluaran === undefined) {
        console.log("Data dengan ID tersebut tidak ditemukan!");
        return;
    }

    console.log("\nData pengeluaran ditemukan!");
    console.log(`ID       : ${pengeluaran.ID}`);
    console.log(`Nama     : ${pengeluaran.Nama}`);
    console.log(`Kategori : ${pengeluaran.Jenis}`);
    console.log(`Jumlah   : ${formatRupiah(pengeluaran.Jml)}`);
}


// 7. FITUR UPDATE

// Mengubah data pengeluaran berdasarkan ID.
// Pengguna dapat menekan Enter untuk mempertahankan nilai lama.
function ubahPengeluaran(): void {
    console.log("\n===== UBAH PENGELUARAN =====");

    if (daftarPengeluaran.length === 0) {
        console.log("Belum ada data pengeluaran!");
        return;
    }

    lihatPengeluaran();

    const inputID: string = readlineSync.question("\nMasukkan ID yang ingin diubah: ");

    if (!validasiID(inputID)) {
        console.log("ID tidak valid!");
        return;
    }

    const pengeluaran: Pengeluaran | undefined =
        cariByID(Number(inputID));

    if (pengeluaran === undefined) {
        console.log("Data dengan ID tersebut tidak ditemukan!");
        return;
    }

    // Menampilkan data lama sebelum perubahan.
    console.log("\nData saat ini:");
    console.log(`Nama     : ${pengeluaran.Nama}`);
    console.log(`Kategori : ${pengeluaran.Jenis}`);
    console.log(`Jumlah   : ${formatRupiah(pengeluaran.Jml)}`);

    console.log("\nTekan Enter jika tidak ingin mengubah suatu kolom.");

    // Meminta perubahan nama.
    const namaBaru: string = readlineSync.question(
        `Nama baru [${pengeluaran.Nama}]: `
    );

    if (namaBaru.trim() !== "") {
        if (namaBaru.trim().length > 0) {
            if (namaBaru.trim() !== pengeluaran.Nama) {
                pengeluaran.Nama = namaBaru.trim();
            }
        }
    }

    // Meminta perubahan kategori.
    const jenisBaru: string = readlineSync.question(
        `Kategori baru [${pengeluaran.Jenis}]: `
    );

    if (jenisBaru.trim() !== "") {
        if (jenisBaru.trim().length > 0) {
            if (jenisBaru.trim() !== pengeluaran.Jenis) {
                pengeluaran.Jenis = jenisBaru.trim();
            }
        }
    }

    // Meminta perubahan jumlah.
    const jumlahBaru: string = readlineSync.question(
        `Jumlah baru [${pengeluaran.Jml}]: Rp`
    );

    if (jumlahBaru.trim() !== "") {
        if (validasiJumlah(jumlahBaru)) {
            if (Number(jumlahBaru) !== pengeluaran.Jml) {
                pengeluaran.Jml = Number(jumlahBaru);
            }
        } else {
            console.log("Jumlah tidak valid. Nilai lama tetap digunakan.");
        }
    }

    console.log("\nData pengeluaran berhasil diperbarui!");
}

// 8. FITUR DELETE

// Menghapus data berdasarkan ID dengan konfirmasi pengguna.

function hapusPengeluaran(): void {
    console.log("\n===== HAPUS PENGELUARAN =====");

    // Memeriksa apakah data pengeluaran kosong.
    if (daftarPengeluaran.length === 0) {
        console.log("Belum ada data pengeluaran!");
        return;
    }

    // Menampilkan seluruh data pengeluaran.
    lihatPengeluaran();

    // Meminta ID pengeluaran yang ingin dihapus.
    const inputID: string = readlineSync.question(
        "\nMasukkan ID yang ingin dihapus: "
    );

    // Memvalidasi input ID.
    if (!validasiID(inputID)) {
        console.log("ID tidak valid!");
        return;
    }

    // Mencari posisi data berdasarkan ID.
    const index: number = daftarPengeluaran.findIndex(
        (pengeluaran) => pengeluaran.ID === Number(inputID)
    );

    // Memeriksa apakah data ditemukan.
    if (index === -1) {
        console.log("Data dengan ID tersebut tidak ditemukan!");
        return;
    }

    // Mengambil data yang akan dihapus.
    const data = daftarPengeluaran[index];

    // Memastikan data tersedia sebelum mengakses propertinya.
    if (!data) {
        console.log("Data tidak ditemukan!");
        return;
    }

    // Meminta konfirmasi sebelum menghapus data.
    const konfirmasi: string = readlineSync.question(
        `Yakin ingin menghapus ${data.Nama}? (Y/N): `
    );

    // Memproses pilihan konfirmasi.
    if (konfirmasi.toLowerCase() === "y") {
        daftarPengeluaran.splice(index, 1);
        console.log("Data berhasil dihapus!");
    } else if (konfirmasi.toLowerCase() === "n") {
        console.log("Penghapusan dibatalkan.");
    } else {
        console.log("Pilihan konfirmasi tidak valid. Data tidak dihapus.");
    }
}

// 9. FITUR SEARCH

// Mencari data berdasarkan kata kunci dan filter kategori.
function filterPengeluaran(): void {
    console.log("\n===== CARI PENGELUARAN =====");

    if (daftarPengeluaran.length === 0) {
        console.log("Belum ada data pengeluaran!");
        return;
    }

    const keyword: string = readlineSync.question(
        "Masukkan kata kunci nama/kategori: "
    );

    const kategori: string = readlineSync.question(
        "Filter kategori (kosongkan jika semua): "
    );

    // Memanggil fungsi pencarian.
    const hasil: Pengeluaran[] = caripengeluaran(keyword, kategori);

    // Menampilkan jumlah hasil pencarian.
    console.log(`\nJumlah hasil ditemukan: ${hasil.length}`);

    if (hasil.length === 0) {
        console.log("Data pengeluaran tidak ditemukan!");
        return;
    }

    console.log("\n===== HASIL PENCARIAN =====");

    for (const pengeluaran of hasil) {
        console.log("--------------------------------");
        console.log(`ID       : ${pengeluaran.ID}`);
        console.log(`Nama     : ${pengeluaran.Nama}`);
        console.log(`Kategori : ${pengeluaran.Jenis}`);
        console.log(`Jumlah   : ${formatRupiah(pengeluaran.Jml)}`);
    }

    console.log("--------------------------------");
}

// 10. FITUR RINGKASAN

// Menampilkan total, rata-rata, dan persentase setiap kategori.

function ringkasanPengeluaran(): void {
    console.log("\n===== RINGKASAN PENGELUARAN =====");

    // Memeriksa apakah data pengeluaran kosong.
    if (daftarPengeluaran.length === 0) {
        console.log("Belum ada data pengeluaran!");
        return;
    }

    // Menghitung total dan rata-rata pengeluaran.
    const total: number = hitungTotal(daftarPengeluaran);
    const rataRata: number = hitungRataRata(daftarPengeluaran);

    console.log(`Jumlah transaksi : ${daftarPengeluaran.length}`);
    console.log(`Total pengeluaran: ${formatRupiah(total)}`);
    console.log(`Rata-rata        : ${formatRupiah(rataRata)}`);

    // Mengelompokkan jumlah pengeluaran berdasarkan kategori.
    const ringkasan: Record<string, number> = {};

    for (const pengeluaran of daftarPengeluaran) {
        // Mengambil nilai kategori sebelumnya atau 0 jika belum ada.
        ringkasan[pengeluaran.Jenis] =
            (ringkasan[pengeluaran.Jenis] ?? 0) + pengeluaran.Jml;
    }

    console.log("\n===== PENGELUARAN PER KATEGORI =====");

    // Menampilkan ringkasan setiap kategori.
    for (const kategori in ringkasan) {
        const jumlahKategori: number = ringkasan[kategori] ?? 0;

        // Menghitung persentase kategori terhadap total.
        let persentase: number = jumlahKategori;
        persentase *= 100;
        persentase /= total;

        // Menghitung selisih terhadap rata-rata.
        const selisih: number = jumlahKategori - rataRata;

        console.log(`\nKategori  : ${kategori}`);
        console.log(`Jumlah    : ${formatRupiah(jumlahKategori)}`);
        console.log(`Persentase: ${persentase.toFixed(2)}%`);

        if (selisih > 0) {
            console.log(
                `Di atas rata-rata sebesar ${formatRupiah(selisih)}`
            );
        } else if (selisih < 0) {
            console.log(
                `Di bawah rata-rata sebesar ${formatRupiah(Math.abs(selisih))}`
            );
        } else {
            console.log("Sama dengan rata-rata pengeluaran.");
        }
    }

    // Meminta anggaran untuk dibandingkan dengan total pengeluaran.
    const inputAnggaran: string = readlineSync.question(
        "\nMasukkan anggaran untuk dibandingkan: Rp"
    );

    const anggaran: number = Number(inputAnggaran);

    // Memvalidasi input anggaran.
    if (!Number.isFinite(anggaran) || anggaran < 0 || inputAnggaran.trim() === "") {
        console.log("Anggaran harus berupa angka dan tidak boleh negatif!");
        return;
    }

    // Menghitung sisa anggaran.
    let sisaAnggaran: number = anggaran;
    sisaAnggaran -= total;

    if (sisaAnggaran > 0) {
        console.log(`Sisa anggaran: ${formatRupiah(sisaAnggaran)}`);
    } else if (sisaAnggaran < 0) {
        console.log(
            `Anggaran terlampaui sebesar ${formatRupiah(Math.abs(sisaAnggaran))}`
        );
    } else {
        console.log("Anggaran telah digunakan seluruhnya.");
    }
}

// Menjalankan Program
main()