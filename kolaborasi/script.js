const btnReadMore = document.getElementById('btn-read-more');
const modalAbout = document.getElementById('extra-content'); // Kita pakai ID yang sudah ada di HTML kamu

if (btnReadMore && modalAbout) {
    // Tambahkan tombol silang secara otomatis ke dalam kotak
    modalAbout.innerHTML += '<span class="close-btn">&times;</span>';
    const closeBtn = modalAbout.querySelector('.close-btn');

    // Ubah class extra-content kamu menjadi modal
    modalAbout.classList.add('modal-overlay');
    modalAbout.classList.remove('hidden');

    btnReadMore.addEventListener('click', function () {
        modalAbout.classList.add('show-modal');
        document.body.style.overflow = 'hidden'; // Agar web di belakang gak bisa di-scroll
    });

    closeBtn.addEventListener('click', function () {
        modalAbout.classList.remove('show-modal');
        document.body.style.overflow = 'auto'; // Aktifkan scroll lagi
    });

    // Klik di luar kotak hitam juga menutup
    modalAbout.addEventListener('click', function (e) {
        if (e.target === modalAbout) {
            modalAbout.classList.remove('show-modal');
            document.body.style.overflow = 'auto';
        }
    });
}

<script>
const filterButtons = document.querySelectorAll('.portfolio-sidebar li');
const portfolioItems = document.querySelectorAll('.port-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all') {
                item.classList.remove('hide');
                item.classList.add('glow-active');
                setTimeout(() => item.classList.remove('glow-active'), 1000);
            } else if (item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide');
                item.classList.add('glow-active');
            } else {
                item.classList.add('hide');
                item.classList.remove('glow-active');
            }
        });
    });
});
</script>