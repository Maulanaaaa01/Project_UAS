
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
    while (true) {
        console.log("\n========== EXPENSE TRACKER ==========");
        console.log("1. Tambah pengeluaran");
        console.log("2. Lihat pengeluaran");
        console.log("3. Ubah pengeluaran");
        console.log("4. Hapus pengeluaran");
        console.log("5. Total pengeluaran");
        console.log("6. Filter kategori");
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
                console.log("Tambah Pengeluaran")
                break;
            case 2:
                console.log("Lihat Pengeluaran")                   
                break;
            case 3:
                console.log("Ubah Pengeluaran")                                 
                break;
            case 4:               
                console.log("Hapus Pengeluaran")                                 
                break;
            case 5:
                console.log("Total Pengeluaran")                                     
                break;
            case 6:
                console.log("Filter Pengeluaran")                                     
                break;
            case 7:
                console.log("Ringkasan Pengeluaran")                                     
                break;
            case 8:
                console.log("Terima kasih telah menggunakan Expense Tracker!");
                return;
        }
    }
}
// Fitur Create

// ==================================================
// 2. FUNGSI VALIDASI
// ==================================================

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

// Menambahkan dat pengeluaran baru  ke dalam array.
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
