document.addEventListener("DOMContentLoaded", () => {

    // MENU MOBILE
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-menu");

    toggle.addEventListener("click", () => {
        nav.style.display = nav.style.display === "flex" ? "none" : "flex";
    });

    // FORM PEMESANAN
    const form = document.getElementById("booking-form");
    const result = document.getElementById("booking-result");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let nama = form.nama.value;
        let tanggal = form.tanggal.value;
        let jumlah = parseInt(form.jumlah.value);

        let hari = new Date(tanggal).getDay();
        let harga = (hari === 0 || hari === 6) ? 40000 : 30000;

        let total = jumlah * harga;

        result.innerHTML = `
            <div class="hasil">
                <h4>Terima kasih, ${nama}!</h4>
                <p>Tanggal Kunjungan: ${tanggal}</p>
                <p>Jumlah Tiket: ${jumlah}</p>
                <p><strong>Total Pembayaran: Rp${total.toLocaleString()}</strong></p>
            </div>
        `;
    });

    // ANIMASI MASUK
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("inview");
            }
        });
    });

    document.querySelectorAll(".feature-card, .brick, .paket-card").forEach(el => {
        observer.observe(el);
    });

});