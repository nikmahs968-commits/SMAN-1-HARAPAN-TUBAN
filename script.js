// Cek apakah JavaScript berhasil berjalan
console.log("Website SMAN 1 HARAPAN TUBAN berhasil dibuka");


// Pesan saat halaman pertama kali dibuka
window.onload = function() {
    console.log("Selamat datang di website resmi SMAN 1 HARAPAN TUBAN");
};



// Tombol interaksi
document.addEventListener("DOMContentLoaded", function() {

    const tombol = document.querySelector("button");


    if (tombol) {
        tombol.addEventListener("click", function() {

            alert("Terima kasih telah mengunjungi website SMAN 1 HARAPAN TUBAN.");

        });
    }



    // Mengubah tahun footer otomatis
    const footer = document.querySelector("footer");


    if (footer) {

        let tahunSekarang = new Date().getFullYear();

        footer.innerHTML = "© " + tahunSekarang + " SMAN 1 HARAPAN TUBAN";

    }


});




// Fungsi tombol daftar
function daftar() {

    alert(
        "Terima kasih telah berminat bergabung dengan SMAN 1 HARAPAN TUBAN.\n" +
        "Informasi pendaftaran dapat diperoleh melalui kontak resmi sekolah."
    );

}