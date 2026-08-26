const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});

const form = document.getElementById("whatsappForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const whatsapp = document.getElementById("whatsapp").value;
    const layanan = document.getElementById("layanan").value;
    const pesan = document.getElementById("pesan").value;

    const nomorTujuan = "6285241870000";

    const pesanWhatsApp =
        `Halo, saya ingin berkonsultasi mengenai proyek.

Nama: ${nama}
Nomor WhatsApp: ${whatsapp}
Layanan: ${layanan}

Detail Proyek:
${pesan}`;

    const url =
        `https://wa.me/${nomorTujuan}?text=${encodeURIComponent(pesanWhatsApp)}`;

    window.open(url, "_blank");
});