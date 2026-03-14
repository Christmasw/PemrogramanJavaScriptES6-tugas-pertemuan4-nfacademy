class Pelanggan {
    constructor(nama, nomorTelepon, kendaraanDisewa) {
        this.nama = nama;
        this.nomorTelepon = nomorTelepon;
        this.kendaraanDisewa = kendaraanDisewa;
    }
}

class SistemTransportasi {
    constructor() {
        this.daftar = [];
    }
    
    tambahPelanggan(pelanggan) {
        this.daftar.push(pelanggan);
        this.tampilkanPelanggan();
    }

    tampilkanPelanggan() {
        let tabel = document.getElementById("daftarPelanggan");
        tabel.innerHTML = "";

        this.daftar.forEach(p => {
            tabel.innerHTML += `
            <tr>
                <td>${p.nama}</td>
                <td>${p.nomorTelepon}</td>
                <td>${p.kendaraanDisewa}</td>
            </tr>
            `;
        });
    }
}

let sistem = new SistemTransportasi();

document.getElementById("formPelanggan").addEventListener("submit", function (e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let telepon = document.getElementById("telepon").value;
    let kendaraan = document.getElementById("kendaraan").value;

    let pelangganBaru = new Pelanggan(nama, telepon, kendaraan);

    sistem.tambahPelanggan(pelangganBaru);

    this.reset();
});