
        //  Ini adalah pembungkus utama untuk semua kode. Perintah ini memberi tahu browser untuk jangan jalankan kode JavaScript apapun sebelum seluruh halaman HTML selesai dimuat. Ini sangat penting untuk mencegah error, karena JavaScript tidak akan bisa menemukan elemen (display, buttons, dll.) jika HTML-nya belum siap.
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Bagian ini berfungsi untuk memegang elemen-elemen HTML agar bisa dikontrol oleh JavaScript. 
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Ini adalah persiapan variabel yang menyimpan link (URL) ke tiga gambar status yang berbeda 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Ini adalah definisi sebuah fungsi. Tugas fungsi ini adalah mengganti gambar status di bagian atas kalkulator. 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Ini adalah bagian default dari fungsi changeImage. Jika state yang diberikan bukan 'success' atau 'error', kode ini akan mengembalikan gambar status ke gambar normal (imgNormal yang bertuliskan Kalkulator). 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              ini adalah definisi fungsi. Fungsi ini akan dipanggil ketika pengguna menekan tombol "C". Tugasnya adalah melakukan dua hal yaitu Mengosongkan layar kalkulator, atau Mengembalikan gambar status ke tampilan "Kalkulator" normal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Ini adalah fungsi untuk tombol DEL (delete/backspace). Fungsi slice(0, -1) mengambil semua teks yang ada di layar (display.value), lalu mengembalikannya kecuali 1 karakter terakhir. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Ini adalah fungsi yang dipanggil oleh tombol angka (0-9) dan operator (+, -, *, /, %, .). Fungsi ini mengambil value dari tombol yang ditekan dan menambahkannya ke akhir teks yang sudah ada di layar. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Ini adalah definisi fungsi yang bertugas untuk menghitung hasil akhir dari ekspresi matematika di layar. 
             */
            function calculateResult() {
                //  Ini adalah pengecekan error. Jika pengguna menekan = saat layar kosong (display.value === ''), kode ini akan memanggil fungsi changeImage 'error' (untuk menampilkan gambar "Error!") dan mengubah teks layar menjadi "Kosong!". 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  perintah setTimeout digunakan untuk memberi jeda waktu. Kode ini akan memanggil fungsi clearDisplay setelah 1500 milidetik. 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Kode ini memberi tahu JavaScript untuk mencoba menjalankan kode perhitungan di dalamnya. Jika terjadi error saat menghitung, program tidak akan crash, tetapi akan melompat ke blok catch.
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  kode ini akan mengganti semua (/g) simbol % di layar dengan teks '/100'.
                    ); 
                    
                    //  Fungsi isFinite memeriksa apakah result adalah angka yang valid. Jika hasilnya adalah Infinity atau NaN, kondisi ini akan gagal (false). 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  kode ini akan memanggil fungsi changeImage 'success' untuk menampilkan gambar "Sukses!", menandakan perhitungan berhasil. 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Perintah ini memanggil fungsi changeImage untuk menampilkan gambar "Error!" di bagian atas kalkulator, memberi tahu pengguna bahwa perhitungan mereka gagal. 
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Kode ini mengambil semua tombol yang disimpan dalam variabel buttons dan mengulangi (looping) satu per satu. 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  cara yang rapi untuk mengontrol alur program berdasarkan nilai dari variabel value.
                    switch(value) {
                        case 'C':
                            //  Kode ini memanggil fungsi clearDisplay yang sudah dibuat sebelumnya. Fungsi ini akan mengosongkan layar (display.value = '') dan mengembalikan gambar status ke normal. 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Kode ini memanggil fungsi deleteLastChar yang dibuat sebelumnya, yang berfungsi untuk menghapus satu karakter terakhir dari layar. 
                            deleteLastChar();
                            break;
                        case '=':
                            //  Memanggil fungsi calculateResult yang dibuat sebelumnya untuk menghitung hasil, mengecek error, dan menampilkannya di layar.
                            calculateResult();
                            break;
                        default:
                            //  Ini adalah blok default yang berjalan saat tombol angka (0-9) atau operator (+, -, *, /, %) ditekan.  
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kodingan ini berfungsi untuk menambahkan fungsionalitas keyboard ke kalkulator Anda. Kode ini mematuhi tombol apa saja yang ditekan oleh pengguna di keyboard ('keydown') dan kemudian memanggil fungsi yang sesuai. 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
