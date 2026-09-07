document.addEventListener('DOMContentLoaded', () => {
    muatDataTamu();

    const formBukuTamu = document.getElementById('formBukuTamu');
    if (formBukuTamu) {
        formBukuTamu.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!this.checkValidity()) {
                e.stopPropagation();
                this.classList.add('was-validated');
                return;
            }

            const nama = document.getElementById('namaTamu').value;
            const pesan = document.getElementById('pesanTamu').value;
            const ratingValue = parseInt(document.getElementById('ratingTamu').value);
            const bintang = '⭐'.repeat(ratingValue);

            const sekarang = new Date();
            const waktuFormat = `${sekarang.getDate().toString().padStart(2, '0')}/${(sekarang.getMonth() + 1).toString().padStart(2, '0')}/${sekarang.getFullYear()} - ${sekarang.getHours().toString().padStart(2, '0')}:${sekarang.getMinutes().toString().padStart(2, '0')}`;

            const dataTamu = { waktu: waktuFormat, nama, bintang, pesan };

            let daftarTamu = JSON.parse(localStorage.getItem('kopiNusantaraTamu')) || [];
            daftarTamu.push(dataTamu);
            localStorage.setItem('kopiNusantaraTamu', JSON.stringify(daftarTamu));

            renderTabelTamu(dataTamu);

            this.reset();
            this.classList.remove('was-validated');
        });
    }
});

function muatDataTamu() {
    let daftarTamu = JSON.parse(localStorage.getItem('kopiNusantaraTamu')) || [];
    if (daftarTamu.length === 0) {
        daftarTamu = [{
            waktu: "12/04/2026 - 10:30",
            nama: "Budi",
            bintang: "⭐⭐⭐⭐⭐",
            pesan: "Kopinya mantap, tempatnya asik buat nongkrong!"
        }];
    }
    daftarTamu.forEach(tamu => renderTabelTamu(tamu));
}

function renderTabelTamu(tamu) {
    const barisBaru = `<tr>
        <td>${tamu.waktu}</td>
        <td class="fw-semibold">${tamu.nama}</td>
        <td class="text-nowrap">${tamu.bintang}</td>
        <td>${tamu.pesan}</td>
    </tr>`;
    document.getElementById('isiTabelTamu').insertAdjacentHTML('beforeend', barisBaru);
}