import type { SundialArticle } from '../types'

export const sundials: SundialArticle[] = [
  {
    id: 'horizontal',
    name: 'Sundial Horizontal',
    shortName: 'Horizontal',
    badge: 'Bidang datar',
    lead: 'Jam matahari dengan bidang dial sejajar permukaan tanah dan gnomon sejajar sumbu rotasi Bumi.',
    definition:
      'Sundial horizontal adalah bentuk jam matahari yang paling mudah ditempatkan di taman, halaman sekolah, atau meja luar ruang. Bidang dial diletakkan mendatar. Gnomon tidak sekadar dibuat tegak, melainkan diarahkan ke kutub langit setempat sehingga kemiringannya terhadap bidang horizontal sama dengan nilai mutlak lintang lokasi.',
    principle: [
      'Garis utara–selatan pada dial harus mengikuti utara sejati, bukan sekadar utara magnetik kompas.',
      'Di belahan utara gnomon mengarah ke utara; di belahan selatan gnomon mengarah ke selatan.',
      'Garis jam tidak berjarak sama. Sudutnya berubah menurut lintang karena bidang dial tidak tegak lurus terhadap sumbu Bumi.',
      'Bayangan menunjukkan waktu matahari setempat. Waktu resmi masih dapat berbeda akibat bujur zona dan persamaan waktu.',
    ],
    strengths: [
      'Paling sederhana dibuat dan mudah dipasang pada permukaan datar.',
      'Cocok untuk demonstrasi hubungan lintang, arah kutub, dan pola bayangan.',
      'Dapat dibuat permanen dari batu, logam, kayu, atau dicetak sebagai alat peraga.',
    ],
    limitations: [
      'Memerlukan area yang terbuka dan menerima matahari langsung.',
      'Genangan air, kemiringan meja, atau salah orientasi utara–selatan mengurangi ketelitian.',
      'Tidak langsung menunjukkan waktu resmi tanpa koreksi.',
    ],
    materials: [
      'Papan datar, akrilik, kayu lapis, aluminium, atau karton tebal.',
      'Gnomon berbentuk segitiga atau batang yang cukup kaku.',
      'Busur derajat, penggaris, pensil, lem atau sekrup.',
      'Kompas dan koreksi deklinasi magnetik, atau metode bayangan tengah hari untuk mencari utara sejati.',
      'Waterpass untuk memastikan permukaan benar-benar mendatar.',
    ],
    steps: [
      'Tentukan koordinat lintang dan bujur lokasi pemasangan.',
      'Buat bidang dial dan tandai garis tengah utara–selatan.',
      'Buat gnomon dengan sudut kemiringan sebesar nilai mutlak lintang lokasi.',
      'Pasang gnomon tepat pada garis tengah dan pastikan tegak lurus terhadap garis timur–barat.',
      'Buat garis jam dari hasil perhitungan atau gunakan simulasi untuk mengecek arah bayangan setiap jam matahari.',
      'Letakkan dial pada permukaan datar dan arahkan gnomon ke kutub langit setempat.',
    ],
    calibration: [
      'Periksa kerataan bidang dengan waterpass.',
      'Bandingkan bayangan saat tengah hari matahari dengan garis 12.',
      'Gunakan koreksi bujur dan persamaan waktu saat membandingkan dengan jam tangan.',
    ],
    simulationNotes: [
      'Model 3D memperlihatkan bidang mendatar, gnomon polar, arah Matahari, dan garis bantu bayangan.',
      'Perubahan lintang langsung mengubah kemiringan gnomon dan susunan garis jam.',
    ],
  },
  {
    id: 'vertical',
    name: 'Sundial Vertical',
    shortName: 'Vertical',
    badge: 'Dinding vertikal',
    lead: 'Jam matahari pada bidang dinding dengan gnomon tetap sejajar sumbu rotasi Bumi.',
    definition:
      'Sundial vertical dipasang pada dinding atau bidang tegak. Versi dalam simulator menganggap dinding menghadap ke arah khatulistiwa: menghadap selatan di belahan utara dan menghadap utara di belahan selatan. Orientasi tersebut memberikan paparan matahari yang relatif baik pada banyak lokasi.',
    principle: [
      'Bidang dial tegak lurus terhadap bidang horizontal.',
      'Gnomon berada pada garis yang sejajar sumbu Bumi, meskipun bagian fisik yang menonjol dari dinding dapat tampak mengarah ke bawah.',
      'Susunan garis jam dipengaruhi lintang dan arah hadap dinding.',
      'Dinding yang menyimpang dari arah khatulistiwa memerlukan rumus dial menurun atau declining dial yang lebih khusus.',
    ],
    strengths: [
      'Hemat ruang dan dapat menjadi elemen fasad bangunan.',
      'Lebih aman dari genangan dan gangguan permukaan tanah.',
      'Cocok untuk sekolah, masjid, kampus, museum, dan ruang publik.',
    ],
    limitations: [
      'Hanya berfungsi ketika dinding menerima sinar matahari langsung.',
      'Arah hadap dinding sangat menentukan rentang jam yang dapat dibaca.',
      'Pemasangan pada dinding yang tidak tegak atau tidak diketahui azimutnya dapat menimbulkan kesalahan besar.',
    ],
    materials: [
      'Papan tahan cuaca atau permukaan dinding yang rata.',
      'Batang gnomon atau pelat segitiga.',
      'Waterpass vertikal, penggaris, busur derajat, dan alat ukur azimut.',
      'Sekrup, fisher, atau perekat konstruksi sesuai bahan dinding.',
      'Lapisan pelindung luar ruang yang tidak terlalu mengilap.',
    ],
    steps: [
      'Pilih dinding yang menerima matahari langsung selama beberapa jam.',
      'Ukur arah hadap dinding dan pastikan bidang benar-benar vertikal.',
      'Untuk rancangan sederhana, pilih dinding menghadap khatulistiwa.',
      'Tandai garis vertikal tengah sebagai garis tengah hari.',
      'Pasang gnomon sejajar sumbu Bumi sesuai lintang lokasi.',
      'Plot garis jam berdasarkan lintang dan azimut dinding, lalu uji pada beberapa waktu berbeda.',
    ],
    calibration: [
      'Periksa ketegakan garis tengah menggunakan waterpass.',
      'Pastikan dinding tidak ternaungi atap, pohon, atau bangunan lain pada jam penggunaan.',
      'Validasi arah garis 12 menggunakan saat Matahari melintasi meridian lokal.',
    ],
    simulationNotes: [
      'Simulator mengatur dinding menghadap khatulistiwa secara otomatis berdasarkan tanda lintang.',
      'Bayangan dapat hilang ketika Matahari berada di belakang bidang dinding.',
    ],
  },
  {
    id: 'equatorial',
    name: 'Sundial Equatorial',
    shortName: 'Equatorial',
    badge: 'Dial sejajar ekuator',
    lead: 'Bidang dial dibuat sejajar bidang ekuator Bumi sehingga garis jam berjarak sama 15°.',
    definition:
      'Pada sundial equatorial, bidang dial tegak lurus terhadap sumbu rotasi Bumi. Karena Bumi berputar sekitar 15° setiap jam, garis jam pada dial dapat dibuat radial dengan selang sudut yang sama. Gnomon ditempatkan tegak lurus bidang dial dan mengikuti sumbu Bumi.',
    principle: [
      'Normal bidang dial sejajar sumbu rotasi Bumi.',
      'Setiap satu jam bersesuaian dengan rotasi sudut sekitar 15°.',
      'Sisi atas dan bawah dial digunakan bergantian menurut musim karena posisi Matahari berpindah terhadap ekuator langit.',
      'Gnomon menjadi sumbu pusat yang menembus atau menonjol pada kedua sisi bidang dial.',
    ],
    strengths: [
      'Garis jam paling mudah dibagi karena berjarak sama.',
      'Sangat baik untuk menjelaskan rotasi Bumi dan sistem koordinat ekuatorial.',
      'Dapat dijadikan model dasar untuk memahami jenis sundial lain.',
    ],
    limitations: [
      'Bidang dial perlu disangga pada sudut yang tepat.',
      'Pembacaan berpindah sisi antara musim ketika Matahari berada di utara atau selatan ekuator langit.',
      'Konstruksi lingkaran miring memerlukan rangka yang lebih kokoh.',
    ],
    materials: [
      'Piringan kayu, akrilik, logam, atau karton tebal.',
      'Batang lurus untuk gnomon atau sumbu.',
      'Penyangga yang dapat mengunci kemiringan.',
      'Busur derajat, penggaris, jangka, dan alat pemotong.',
      'Kompas atau metode penentuan arah sejati.',
    ],
    steps: [
      'Buat piringan dial dan tandai pusatnya.',
      'Bagi keliling menjadi garis jam dengan interval 15°.',
      'Pasang gnomon tegak lurus piringan melalui pusat.',
      'Miringkan piringan sehingga normal bidangnya mengarah ke kutub langit.',
      'Arahkan sumbu gnomon ke utara langit di belahan utara atau selatan langit di belahan selatan.',
      'Gunakan sisi piringan yang terkena sinar Matahari untuk membaca waktu.',
    ],
    calibration: [
      'Periksa bahwa gnomon benar-benar tegak lurus bidang dial.',
      'Ukur kemiringan sumbu sebesar nilai mutlak lintang terhadap bidang horizontal.',
      'Pastikan garis 12 berada pada bidang meridian utara–selatan.',
    ],
    simulationNotes: [
      'Piringan 3D selalu diputar sehingga normalnya mengikuti sumbu Bumi.',
      'Skala tersedia pada sisi depan dan belakang, mencakup 360° dengan pembagian 15° per jam dan tanda kecil setiap 5°.',
      'Sisi yang menerima bayangan berubah otomatis menurut tanggal, lokasi, dan posisi Matahari.',
    ],
  },
  {
    id: 'polar',
    name: 'Sundial Polar',
    shortName: 'Polar',
    badge: 'Bidang sejajar sumbu Bumi',
    lead: 'Bidang dial dibuat sejajar sumbu Bumi, sedangkan gnomon menonjol tegak lurus terhadap bidang.',
    definition:
      'Sundial polar menggunakan bidang dial yang sejajar dengan sumbu rotasi Bumi. Pada rancangan klasik, garis jam dapat berupa garis-garis sejajar yang jaraknya mengikuti tangen sudut jam. Simulator menampilkan bidang memanjang mengikuti arah sumbu kutub dan sebuah gnomon pendek yang tegak lurus bidang.',
    principle: [
      'Salah satu arah utama pada bidang dial dibuat sejajar sumbu Bumi.',
      'Bidang miring sebesar nilai mutlak lintang terhadap bidang horizontal.',
      'Garis jam pada model ideal dapat dibuat sejajar dengan sumbu kutub dan posisi melintangnya mengikuti tangen sudut jam.',
      'Gnomon pendek dipasang tegak lurus terhadap bidang dial.',
    ],
    strengths: [
      'Memberikan hubungan geometris yang jelas antara bidang dial dan sumbu Bumi.',
      'Garis jam dapat dirancang sebagai deretan garis sejajar.',
      'Bentuknya menarik untuk instalasi pendidikan dan arsitektur.',
    ],
    limitations: [
      'Garis jam dekat pukul 06 dan 18 menyebar sangat jauh.',
      'Memerlukan penyangga yang kuat untuk menjaga kemiringan.',
      'Ukuran bidang membatasi rentang waktu yang dapat ditampilkan.',
    ],
    materials: [
      'Papan persegi panjang yang kaku.',
      'Penyangga dengan sudut yang dapat diatur.',
      'Batang pendek untuk gnomon tegak lurus bidang.',
      'Penggaris panjang, busur derajat, pensil, dan alat pemotong.',
      'Kompas dan sarana penentuan utara–selatan sejati.',
    ],
    steps: [
      'Buat bidang dial berbentuk persegi panjang.',
      'Tandai sumbu panjang dial yang akan disejajarkan dengan sumbu Bumi.',
      'Buat garis jam sejajar sumbu panjang dengan jarak yang dihitung dari tinggi gnomon dan sudut jam.',
      'Pasang gnomon tegak lurus bidang dial.',
      'Miringkan bidang sebesar nilai mutlak lintang terhadap horizontal.',
      'Arahkan sumbu panjang dial ke kutub langit setempat.',
    ],
    calibration: [
      'Ukur kemiringan bidang dan arah sumbu panjang secara terpisah.',
      'Pastikan gnomon membentuk sudut 90° terhadap bidang.',
      'Bandingkan posisi bayangan pada pukul matahari 10, 12, dan 14.',
    ],
    simulationNotes: [
      'Simulator menggambar garis jam sejajar pada bidang polar.',
      'Garis ekstrem dapat berada di luar papan karena fungsi tangen meningkat cepat mendekati pukul 06 dan 18.',
    ],
  },
  {
    id: 'analemmatic',
    name: 'Sundial Analemmatic',
    shortName: 'Analemmatic',
    badge: 'Elips dan gnomon bergerak',
    lead: 'Jam matahari berbentuk elips dengan gnomon vertikal yang dipindahkan menurut tanggal.',
    definition:
      'Sundial analemmatic menempatkan angka jam di sepanjang elips. Gnomonnya tegak vertikal dan tidak selalu berada di pusat, melainkan dipindahkan pada garis tanggal utara–selatan. Pada instalasi skala besar, manusia dapat berdiri sebagai gnomon.',
    principle: [
      'Sumbu panjang elips berada pada arah timur–barat dan sumbu pendek pada arah utara–selatan.',
      'Perbandingan sumbu pendek terhadap sumbu panjang terkait sinus nilai mutlak lintang.',
      'Posisi gnomon sepanjang garis tanggal dipengaruhi deklinasi Matahari.',
      'Bayangan gnomon memotong penanda jam pada keliling elips.',
    ],
    strengths: [
      'Interaktif dan cocok dibuat sebagai instalasi lantai atau taman.',
      'Gnomon dapat berupa orang yang berdiri pada penanda tanggal.',
      'Menunjukkan sekaligus pengaruh lintang dan perubahan deklinasi tahunan.',
    ],
    limitations: [
      'Gnomon harus dipindahkan sesuai tanggal agar pembacaan tepat.',
      'Pada lintang sangat rendah elips menjadi sangat pipih sehingga sulit dibuat.',
      'Membutuhkan area lantai yang lebih luas daripada dial kecil.',
    ],
    materials: [
      'Lantai datar, papan lebar, atau lembar cetak besar.',
      'Tali, kapur, cat, atau stiker untuk membuat elips.',
      'Batang vertikal yang dapat dipindahkan, atau ruang bagi pengguna untuk berdiri.',
      'Meteran, penggaris siku, kompas, dan waterpass.',
      'Tabel deklinasi atau simulasi untuk menandai garis tanggal.',
    ],
    steps: [
      'Tentukan panjang sumbu utama elips sesuai ruang yang tersedia.',
      'Hitung sumbu pendek berdasarkan lintang lokasi.',
      'Arahkan sumbu panjang timur–barat dan sumbu pendek utara–selatan.',
      'Plot posisi angka jam di keliling elips.',
      'Buat garis tanggal pada sumbu utara–selatan dan tandai posisi gnomon untuk beberapa bulan.',
      'Saat digunakan, tempatkan gnomon vertikal pada posisi tanggal berjalan.',
    ],
    calibration: [
      'Pastikan bidang benar-benar datar dan orientasi elips tepat.',
      'Periksa posisi gnomon saat ekuinoks; posisinya seharusnya dekat pusat.',
      'Gunakan tanggal aktual karena pergeseran gnomon sepanjang tahun cukup nyata.',
    ],
    simulationNotes: [
      'Posisi batang vertikal dihitung dari deklinasi Matahari pada tanggal yang dipilih.',
      'Bentuk elips otomatis berubah ketika lintang diubah.',
    ],
  },
]

export const sundialById = Object.fromEntries(
  sundials.map((item) => [item.id, item]),
) as Record<SundialArticle['id'], SundialArticle>
