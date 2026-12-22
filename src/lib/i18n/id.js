/*
 * Salinan bahasa Indonesia. Struktur kunci sama persis dengan en.js —
 * kunci apa pun yang hilang di sini otomatis jatuh kembali ke bahasa
 * Inggris, jadi halaman tidak pernah kosong.
 *
 * Pedoman penerjemahan
 * --------------------
 * • Sapaan "kamu", yang lazim dipakai di situs teknis berbahasa
 *   Indonesia.
 * • Istilah khas paradigma (BOX, API, NET, node, service, microVM,
 *   DePIN, nodo, Ergo) dibiarkan apa adanya: itu kosakata proyek,
 *   bukan kata yang perlu diterjemahkan.
 * • HTML inline (<strong>, <em>) dan tanda baca tipografis aslinya
 *   dipertahankan.
 */

export default {
	glossary: {
		toggleOn: 'Jelaskan istilah teknis',
		toggleOff: 'Sembunyikan penjelasan istilah',
		toggleLabel: 'Penjelasan',
		close: 'Tutup',
		explain: 'Apa arti “{term}”?',
		hintTitle: 'Beberapa kata digarisbawahi.',
		hintBody: 'Ketuk kata yang digarisbawahi untuk penjelasan dalam bahasa sehari-hari. Matikan kapan saja lewat tombol di sudut.',
		hintDismiss: 'Mengerti',
		terms: [
			{
				// peer-to-peer
				match: ['Peer-to-Peer', 'peer to peer', 'P2P'],
				title: 'Peer-to-peer',
				body: 'Dua komputer yang berurusan langsung satu sama lain, seperti dua orang teleponan — bukan keduanya mengirim segala sesuatu lewat perusahaan di tengah, seperti email atau pasar. Setiap komputer adalah “peer”: setara, tidak ada yang berkuasa.',
				more: 'Ini penting di sini karena perusahaan di tengah biasanya yang menentukan harga, mengambil komisi, dan bisa menyingkirkanmu. Tanpa itu, tidak ada siapa pun yang harus dimintai izin.'
			},
			{
				// node
				match: ['node', 'nodes', 'nodo'],
				title: 'Node',
				body: 'Satu komputer yang ikut dalam jaringan. Laptopmu, desktop cadangan, server di rak — begitu menjalankan perangkat lunak dan mulai bicara dengan mesin lain, itu node.',
				more: 'Di Celaut, node adalah salah satu dari hanya dua bagian yang bergerak. Ia menyediakan perangkat keras dan memutuskan apa yang berjalan di mana.'
			},
			{
				// service
				match: ['layanan', 'service', 'services'],
				title: 'Service (layanan)',
				body: 'Sepotong perangkat lunak mandiri yang mengerjakan satu tugas dan bisa diserahkan ke mesin mana pun untuk dijalankan — lebih dekat ke sebuah alat daripada program utuh yang kamu instal.',
				more: 'Layanan Celaut disegel: mesin yang menjalankannya tidak melihat ke dalam, dan layanan tidak tahu di mesin mana ia mendarat.'
			},
			{
				// compute
				match: ['komputasi', 'daya komputasi', 'sumber daya komputasi'],
				title: 'Komputasi',
				body: 'Pekerjaan yang benar-benar dilakukan komputer — waktu prosesor, memori, penyimpanan — diperlakukan sebagai sesuatu yang terukur, yang bisa dibeli dan dijual, seperti listrik.',
				more: 'Seseorang butuh perhitungan dan tidak punya mesin kosong; kamu punya mesin yang menganggur. “Komputasi” itulah yang berpindah tangan.'
			},
			{
				// depin
				match: ['DePIN'],
				title: 'DePIN',
				body: 'Singkatan “decentralized physical infrastructure network”. Orang biasa menyumbangkan perangkat keras yang sudah mereka miliki — komputer, hard disk, antena — dan dibayar untuk itu, alih-alih satu perusahaan membangun pusat data lalu menyewakannya.',
				more: 'Armada taksi versus kota di mana siapa pun yang punya mobil bisa menyopir. Layanan yang sama, tanpa pemilik armada.'
			},
			{
				// microvm
				match: ['microVM', 'microVMs', 'micro-VM'],
				title: 'microVM',
				body: 'Komputer kecil, cepat, dan lengkap yang disimulasikan di dalam komputer aslimu. Apa pun yang berjalan di dalamnya bersikap seolah punya mesin sendiri, dan tidak melihat berkasmu, jaringanmu, atau apa pun di perangkat keras sungguhan.',
				more: 'Inilah yang dipakai penyedia awan besar untuk menjalankan kode orang asing di perangkat keras bersama secara aman. Saat pekerjaan selesai, seluruh mesin simulasi dihancurkan.'
			},
			{
				// container
				match: ['Kontainer', 'Container'],
				title: 'Kontainer',
				body: 'Perangkat lunak yang dikemas bersama semua yang dibutuhkannya untuk berjalan — berkas, pengaturan, ketergantungan — sehingga berperilaku sama di mesin mana pun yang membuka paket itu. Seperti kontainer kapal: pelabuhan tidak peduli isinya, hanya bahwa kotaknya standar.'
			},
			{
				// kernel
				match: ['kernel'],
				title: 'Kernel',
				body: 'Inti sistem operasi — bagian yang membagi memori, berbicara dengan perangkat keras, dan memutuskan program mana yang mendapat prosesor berikutnya. Segala yang lain di mesin lewat sini.',
				more: 'Mengapa muncul: jika dua beban berbagi satu kernel, cacat di dalamnya mengenai keduanya. Memberi masing-masing kernel sendiri menghapus jalur bersama itu.'
			},
			{
				// isolation
				match: ['isolasi', 'terisolasi', 'tersandbox'],
				title: 'Isolasi',
				body: 'Menahan program yang sedang berjalan di dalam batas yang tidak bisa dilampauinya — ia hanya melihat apa yang diberikan, bukan mesin di sekelilingnya atau apa pun lain yang berjalan di sana.'
			},
			{
				// sealed
				match: ['tersegel'],
				title: 'Tersegel',
				body: 'Tertutup dua arah: program tidak melihat mesin tempatnya berjalan, dan mesin tidak dapat melihat ke dalam program.',
				more: 'Di Celaut itu kontrak antara node dan service: masing-masing buram bagi yang lain.'
			},
			{
				// deterministic
				match: ['Deterministik', 'determinisme', 'determinism'],
				title: 'Deterministik',
				body: 'Masukan sama, keluaran sama, setiap kali — seperti resep yang menghasilkan kue identik di dapur mana pun, bukan yang bergantung pada kokinya. Mesin, hari, maupun lokasi tidak mengubah hasilnya.',
				more: 'Inilah yang membuat hasil bisa diperiksa orang lain, dan yang membuat tinjauan yang ditulis setahun lalu masih layak dibaca.'
			},
			{
				// decentralized
				match: ['desentralisasi', 'terdesentralisasi'],
				title: 'Terdesentralisasi',
				body: 'Tidak ada kantor pusat. Tidak ada satu perusahaan, server, atau orang yang sistem andalkan, jadi tidak ada yang bisa dimatikan, dibeli, atau diperintahkan tutup.',
				more: 'Uji praktisnya: kalau salah satu peserta hilang semalam, apakah sisanya masih jalan? Jika ya, itu terdesentralisasi.'
			},
			{
				// protocol
				match: ['protokol', 'protokolnya'],
				title: 'Protokol',
				body: 'Aturan yang disepakati dua komputer agar saling mengerti — bahasa bersama, plus etiket siapa bicara kapan. Kedua sisi harus memakai yang sama, kalau tidak tidak ada yang tembus.',
				more: 'Kebanyakan jaringan memaksa semua orang ke satu protokol, jadi semua harus naik versi bersama. Klaim Celaut: tidak perlu. Setiap pasangan bersepakat pada apa yang kebetulan mereka miliki bersama.'
			},
			{
				// specification
				match: ['Spesifikasi'],
				title: 'Spesifikasi',
				body: 'Deskripsi tertulis lengkap, cukup tepat sehingga siapa pun bisa membangun atau menjalankannya dari deskripsi itu saja — denah arsitek, bukan foto rumah yang sudah jadi.',
				more: 'Layanan Celaut didefinisikan sepenuhnya oleh spesifikasinya: berkas, pengaturan, cara mulai. Tidak ada yang dibiarkan diisi mesin tuan rumah.'
			},
			{
				// filesystem
				match: ['sistem berkas', 'filesystem'],
				title: 'Sistem berkas',
				body: 'Seluruh berkas dan folder yang bisa dilihat sebuah program, dan bagaimana mereka disusun. Menspesifikasikannya berarti mendaftar semuanya, bukan “apa pun yang kebetulan ada di komputer itu”.'
			},
			{
				// content-addressed
				match: ['beralamat konten'],
				title: 'Dialamatkan menurut isi',
				body: 'Menamai sesuatu menurut sidik jari yang dihitung dari isinya, bukan memberinya label. Ubah satu bita dan sidik jarinya berubah total, jadi berkas yang ditukar atau diutak-atik tidak bisa menyimpan nama yang sama.',
				more: 'Kamu bisa meminta perangkat lunak yang tepat menurut namanya dan memverifikasi bahwa yang kamu terima persis itu, tanpa percaya pada siapa yang menyerahkannya.'
			},
			{
				// reputation
				match: ['Reputasi'],
				title: 'Reputasi',
				body: 'Catatan publik tentang bagaimana seorang peserta berperilaku sebelumnya — apakah ia menyerahkan apa yang dibayar, atau tidak. Seperti penilaian penjual, kecuali tidak ada perusahaan yang memiliki nilainya dan tidak ada yang bisa mengeditnya diam-diam.',
				more: 'Inilah yang menggantikan kepercayaan di antara orang asing: bukan janji, melainkan catatan yang mahal untuk dirusak.'
			},
			{
				// blockchain
				match: ['blockchain', 'blockchains'],
				title: 'Blockchain',
				body: 'Buku catatan bersama yang salinannya dipegang ribuan komputer sekaligus. Menambah entri mensyaratkan yang lain setuju itu sah, dan entri lama tidak bisa ditulis ulang — jadi tidak ada satu peserta yang mengendalikan sejarah.',
				more: 'Di sini untuk dua pekerjaan sempit: mencatat reputasi, dan menyelesaikan pembayaran antara orang yang belum pernah bertemu. Tidak lebih.'
			},
			{
				// ergo
				match: ['Ergo', 'ERG'],
				title: 'Ergo',
				body: `Salah satu blockchain yang saat ini dipakai Celaut untuk mencatat reputasi dan memindahkan pembayaran. ERG adalah satuan mata uangnya, bersama token native seperti SigUSD dan GluonGold.`,
				more: `Ini pilihan, bukan fondasi: Celaut tidak punya koin sendiri, dan kini juga menyelesaikan pembayaran di Bitcoin — lapisan pembayaran sengaja bisa diganti. <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Selengkapnya soal Ergo →</a>`
			},
			{
				// bitcoin
				match: ['Bitcoin', 'BTC'],
				title: 'Bitcoin',
				body: `Blockchain lain yang bisa dipakai Celaut untuk menyelesaikan pembayaran saat ini, selain Ergo. Reputasi tetap tercatat di Ergo; Bitcoin hanya memindahkan pembayarannya.`
			},
			{
				// dependency
				match: ['ketergantungan', 'dependensi'],
				title: 'Ketergantungan',
				body: 'Sepotong perangkat lunak lain yang dibutuhkan yang ini agar bisa bekerja — seperti resep bergantung pada bahan yang harus dicari terpisah. Menyelesaikannya berarti menemukan dan menyediakan masing-masing sebelum apa pun bisa berjalan.'
			},
			{
				// box
				match: ['BOX'],
				title: 'BOX',
				body: 'Deskripsi tertulis lengkap lingkungan yang dibutuhkan program agar bisa berjalan — jenis prosesor, setiap berkas, pengaturan, di mana ia mulai. Bukan penunjuk ke paket yang disimpan di tempat lain: lingkungannya sendiri, didaftar.',
				more: 'Salah satu dari tiga bagian service Celaut, bersama API dan NET. Karena berkas didaftar bukan diunduh, tidak ada registri image yang bisa hilang di bawahnya.'
			},
			{
				// net
				match: ['NET'],
				title: 'NET',
				body: 'Batas yang dinyatakan tentang apa yang boleh dihubungi program yang sedang berjalan lewat jaringan — layanan luar yang mana, jika ada, dan tidak lebih.',
				more: 'Bagian ketiga dari service Celaut. Service yang tidak menyebut jaringan tidak bisa menjangkau dunia luar, yang juga membuat hasilnya bisa diperiksa.'
			},
			{
				// ledger
				match: ['ledger'],
				title: 'Ledger (buku besar)',
				body: 'Buku tempat sekumpulan rekening dicatat: siapa membayar siapa, siapa berutang apa, satu entri demi satu entri sesuai urutan kejadiannya. Katanya lebih tua dari komputer — pembukuan sebuah toko juga sebuah ledger.',
				more: 'Di sini yang dimaksud yang bersama dan terbuka, seperti yang dijaga sebuah blockchain. Catatan reputasi ditulis ke sana dan pembayaran diselesaikan di sana; arsitekturnya tak menyebut yang mana, dan Ergo adalah yang dipakai hari ini, bukan fondasi.'
			},
			{
				// parent-service
				match: ['service induk', 'induk'],
				title: 'Service induk',
				body: 'Service yang meminta service lain. Sebuah service yang sedang berjalan bisa meminta service tambahan lewat node-nya; yang meminta adalah induknya: ia menyatakan sumber daya yang dibutuhkan masing-masing dan menyerahkan anggaran untuk dibelanjakan.',
				more: 'Induk sekaligus batas atasnya: seorang anak hanya bisa menjangkau jaringan yang sudah dimiliki induknya — tak ada yang dimulai sebuah service bisa menjangkau lebih jauh daripada service itu sendiri.'
			},
			{
				// child-service
				match: ['service anak', 'anak-anaknya', 'anak'],
				title: 'Service anak',
				body: 'Service yang diminta oleh service lain. Yang menjalankannya adalah node, bukan yang meminta: ia menyatakan sumber daya yang ia butuhkan, dan di mana ia akhirnya berjalan bukan keputusan induknya, juga bukan urusannya.',
				more: 'Begitulah pekerjaan besar dibangun di sini — service meminta service, bukan rencana terpusat yang memutuskan apa berjalan di mana.'
			}
		]
	},
	common: {
		scroll: 'Gulir',
		toTop: '↑ Atas',
		backToTop: 'Kembali ke atas',
		gains: 'Untung',
		costs: 'Biaya',
		visit: 'Kunjungi →',
		readMore: 'Baca selengkapnya →',
		viewOnGitHub: 'Lihat di GitHub →',
		languageLabel: 'Bahasa',
		switchLanguage: 'Ganti bahasa',
		toc: {
			nav: 'Navigasi bagian',
			title: 'Di halaman ini',
			open: 'Buka menu bagian',
			close: 'Tutup menu bagian'
		},
		// Labels for the hero carousel’s manual controls. Generic
		// rather than hero-specific, so a second rotating group can
		// reuse them without a second set of strings to translate.
		carousel: {
			nav: 'Sorotan',
			prev: 'Sorotan sebelumnya',
			next: 'Sorotan berikutnya',
			goTo: 'Tampilkan sorotan {n}'
		}
	},
	theme: {
		toLight: 'Beralih ke tema terang',
		toDark: 'Beralih ke tema gelap',
		toggle: 'Ganti tema'
	},
	topbar: {
		nav: 'Bagian Celaut',
		links: {
			depin: {
				label: 'Sewakan PC-mu',
				short: 'Sewa PC'
			},
			developers: {
				label: 'Pengembang',
				short: 'Dev'
			},
			users: {
				label: 'Pengguna',
				short: 'Pengguna'
			},
			paradigm: {
				label: 'Paradigma',
				short: 'Paradigma'
			},
			blog: { label: 'Blog', short: 'Blog' }
		}
	},
	home: {
		hero: {
			tagline: 'Arsitektur Peer-to-Peer untuk Perancangan dan Distribusi Perangkat Lunak',
			primary: 'Mulai pakai',
			secondary: 'Pelajari lebih lanjut',
			facts: [
				'Terinspirasi automata seluler — perilaku global yang tangguh muncul dari aturan lokal yang sederhana.',
				'Deterministik sejak rancangan: masukan yang sama selalu menghasilkan keluaran yang sama dan dapat diverifikasi.',
				'Tanpa registri pusat. Service tersebar peer-to-peer di antara node-node independen.',
				'Setiap service dialamatkan berdasarkan isinya — hash-nya adalah namanya, jadi tak ada yang bisa ditukar diam-diam.',
				'Node menjalankan setiap service tersegel di dalam lingkungan mikro terisolasinya sendiri.',
				'Reputasi hidup di on-chain: kepercayaan itu diraih dan bisa dibuktikan, bukan diberikan oleh penjaga gerbang.',
				'Tiga prinsip, dari hulu ke hilir: desentralisasi, kesederhanaan, dan determinisme.'
			]
		},
		atoms: {
			eyebrow: 'Dua unsur dasar',
			note: 'Dua atom. Spesifikasi, eksekusi, pembayaran, dan reputasi hanyalah cara keduanya berinteraksi.',
			items: [
				{
					title: 'Sebuah node',
					body: '<strong>Komputer atau perangkat</strong> yang berbicara dengan sesamanya dan mengelola eksekusi service. Ia menyediakan perangkat keras, memutuskan apakah pekerjaan dijalankan secara lokal atau diteruskan, dan tak pernah perlu memahami apa yang dilakukan perangkat lunaknya.'
				},
				{
					title: 'Sebuah service',
					body: '<strong>Kontainer perangkat lunak deterministik</strong> yang dibuat untuk satu tugas. Ia tersegel dari node yang menjalankannya: node tidak memeriksa isi programnya, dan program tidak tahu mesin mana yang ia tempati.'
				}
			]
		},
		index: {
			sections: {
				foundations: 'Asal usul',
				atoms: 'Node & service',
				nodes: 'Jaringannya',
				services: 'Service',
				'service-spec': 'Spesifikasi',
				execution: 'Eksekusi',
				determinism: 'Determinisme',
				coordination: 'Koordinasi',
				'core-principles': 'Prinsip',
				'what-is-not': 'Yang bukan Celaut',
				implementations: 'Implementasi',
				applications: 'Aplikasi',
				'user-roles': 'Kamu yang mana?'
			}
		},
		scenes: {
			foundations: {
				label: 'Dari mana asalnya',
				beats: [
					{
						h: 'Semuanya bermula dari segelintir aturan.',
						p: 'Pada 1940-an, <strong>John von Neumann</strong> dan <strong>Stanislaw Ulam</strong> memperkenalkan automata seluler: model yang menunjukkan bagaimana perilaku rumit bisa lahir dari yang sederhana.'
					},
					{
						h: 'Tak ada yang mengatur ini.',
						p: 'Pada 1970, <strong>&ldquo;Game of Life&rdquo; karya John Horton Conway</strong> menjadi contoh klasiknya: sebuah petak di mana tiap sel hanya melihat tetangganya, namun keseluruhannya menghasilkan struktur rumit yang terus berkembang.'
					},
					{
						h: 'Itulah seluruh filosofi rancangannya.',
						p: 'Gagasan ini memberi petunjuk bagaimana sistem terdesentralisasi bisa <strong>mencapai kerumitan tanpa kendali pusat</strong> — filosofi yang memandu Celaut. Aturan sederhana di tingkat node dan service, sistem adaptif di atasnya.',
						note: 'Desentralisasi · Kesederhanaan · Determinisme'
					}
				]
			},
			nodes: {
				label: 'Jaringannya',
				beats: [
					{
						h: 'Punya node bukanlah pembedanya.',
						p: 'Kebanyakan jaringan terdesentralisasi punya node, dan sebagian besar tetap bergantung pada satu hal yang berkuasa: <strong>protokol yang harus dijalankan semua orang</strong>. Aturannya jadi pusat, sekalipun mesinnya tidak.'
					},
					{
						h: 'Celaut tak punya protokol yang harus disepakati.',
						p: 'Node tak perlu menyepakati protokol komunikasi lebih dulu — mereka <strong>menyatakan antarmuka yang didukung dan metode pembayaran yang diterima saat berkontak</strong>. Dua node membicarakan apa pun yang kebetulan sama-sama mereka punya; di mana tak ada irisan, mereka cukup tidak bicara.'
					},
					{
						h: 'Jadi kamu mengubah node-mu, bukan jaringannya.',
						p: 'Kebijakan harga baru, metode pembayaran lain, format spesifikasi yang belum diurai siapa pun — kamu <strong>menerapkannya di node-mu sendiri</strong> dan ia bekerja dengan siapa pun yang sudah mendukungnya. Tak ada pemungutan suara, tak ada yang perlu dimigrasikan, dan <strong>tak ada hard fork yang harus dilewati</strong>.',
						note: 'Tanpa protokol bersama. Tanpa versi bersama. Tanpa izin.'
					}
				]
			},
			services: {
				label: 'Apa yang berjalan di atasnya',
				beats: [
					{
						h: 'Service adalah kontainer tersegel.',
						p: 'Service di Celaut adalah <strong>kontainer perangkat lunak deterministik</strong> yang dirancang untuk tugas tertentu. Tak lebih rumit dari itu.'
					},
					{
						h: 'Mengikuti prinsip kotak hitam.',
						p: 'Mereka beroperasi <strong>terlepas dari node yang menjalankannya</strong>, dan hanya fokus pada fungsinya. Node tak perlu memahami service, dan service tak perlu tahu apa pun tentang node.'
					},
					{
						h: 'Terisolasi, setiap kali.',
						p: 'Setiap permintaan berjalan sebagai <strong>proses terisolasi</strong> — di dalam <strong>mesin virtual</strong>-nya sendiri, dengan kernel sendiri dan batas yang ditegakkan perangkat keras — yang menyembunyikan lingkungan eksekusi dan menjaga batas keamanan tetap utuh.',
						note: 'Apa yang masuk, apa yang keluar. Itulah seluruh antarmukanya.'
					}
				]
			},
			'service-spec': {
				label: 'Bagaimana service dispesifikasikan',
				explore: 'Jelajahi {what}',
				exploreClose: 'Kembali ke service utuh',
				beats: [
					{
						h: '<strong>BOX</strong> — lingkungannya.',
						p: 'Arsitektur, sistem berkas, variabel lingkungan, entrypoint, konfigurasi, dan sumber daya. Ia menentukan seluruh struktur berkas secara langsung alih-alih bergantung pada image atau repositori eksternal, dan itulah yang membuat eksekusi bisa direproduksi di node mana pun.'
					},
					{
						h: '<strong>API</strong> — antarmukanya.',
						p: 'Cara berkomunikasi dengan service, sistem pembayaran yang diterimanya, dan biaya terkait. Ini memungkinkan service dipakai tanpa ada pengendali pusat yang menegosiasikan protokol atas namanya.'
					},
					{
						h: '<strong>NET</strong> — cakupan jaringannya.',
						p: 'Secara bawaan sebuah service <strong>terisolasi</strong>: ia hanya bisa bicara dengan induknya, anak-anaknya, dan node yang menjalankannya. Jika ia butuh dunia luar, <strong>jaringan yang akan dijangkaunya disebutkan dalam spesifikasinya sendiri</strong> — node memberikannya, karena ia ingin menjalankan service dengan benar, dan kamu mendapat jaminan bahwa ia tak akan pernah menjangkau tempat lain.'
					},
					{
						h: 'Tiga komponen. Satu service portabel.',
						p: 'Bersama-sama ketiganya menciptakan <strong>service yang portabel dan dapat direproduksi</strong>, yang berperilaku konsisten di seluruh jaringan sambil menjaga keamanan dan determinisme.',
						note: 'Tanpa dependensi pihak ketiga. Tak ada yang dibiarkan implisit.'
					}
				]
			},
			execution: {
				label: 'Siapa memutuskan apa',
				beats: [
					{
						h: 'Sebuah service meminta anak-anaknya.',
						p: 'Service bisa meminta eksekusi <strong>service anak</strong> lewat node-nya. Ia menyatakan <strong>sumber daya yang dibutuhkan masing-masing</strong> dan menyerahkan anggaran untuk dibelanjakan. Bukan mesin, bukan wilayah — sumber daya.'
					},
					{
						h: 'Node memutuskan di mana mereka berjalan.',
						p: 'Ia membandingkan <strong>biaya menjalankan instans secara lokal dengan harga yang ditawarkan tiap rekannya</strong> dan memilih yang dianggap terbaik. Satu anak tinggal di sini; yang lain mendarat di rekan lain.'
					},
					{
						h: 'Induknya tak pernah tahu.',
						p: 'Ia tak tahu apakah seorang anak berakhir di mesin ini atau di tempat lain, dan memang tak perlu tahu. Yang ia amati hanyalah <strong>apa yang dikonsumsi anak-anaknya dan seberapa cepat mereka membelanjakannya</strong>, supaya bisa menyeimbangkannya.'
					},
					{
						h: 'Pemisahan itulah seluruh kuncinya.',
						p: 'Pengelola node mengurus sisi fisik: perangkat keras, kapasitas, harga, penempatan. Pengembang service <strong>menyatakan sumber daya yang dibutuhkan dan tak menyebut apa pun soal infrastruktur</strong>. Tak ada yang harus mengerjakan tugas pihak lain — dan justru itulah yang menjaga kedua sisi tetap sederhana.',
						note: 'Dua urusan. Satu garis bersih di antaranya.'
					}
				]
			},
			determinism: {
				label: 'Kenapa ini bertahan',
				beats: [
					{
						h: 'Masukan sama. Keluaran sama.',
						p: 'Service dispesifikasikan sepenuhnya untuk mengejar <strong>hasil yang dapat direproduksi</strong> lintas waktu dan node. Dengan masukan yang sama, spesifikasi yang sama semestinya menghasilkan keluaran yang sama, di mana pun dan kapan pun dijalankan.'
					},
					{
						h: 'Bukan jaminan dalam setiap kasus.',
						p: 'Service yang menjangkau jaringan tidak bisa sepenuhnya direproduksi — jaringan menjawab berbeda. Tapi sebuah <strong>spesifikasi membawa jauh lebih banyak daripada definisi Docker</strong>: arsitektur, seluruh sistem berkas, entrypoint, konfigurasi. Jadi ini jauh lebih dekat ke menjalankan program biasa ketimbang menarik image lalu berharap.'
					},
					{
						h: 'Yang membuat kepercayaan bisa diukur.',
						p: 'Karena perangkat lunaknya tak bisa melenceng, <strong>bukti reputasi yang dicatat beberapa waktu lalu masih mengatakan sesuatu yang benar hari ini</strong> — sepanjang service itu tak menjangkau jaringan, yang memang keadaan bawaannya.'
					},
					{
						h: 'Dan ia ikut berpindah.',
						p: 'Karena tak ada bagian lingkungan yang diserahkan pada mesin inang, spesifikasi yang sama menghasilkan perilaku yang sama di <strong>sebuah laptop, server nganggur, atau node yang belum pernah kamu dengar</strong>. Di mana ia berjalan berhenti menjadi bagian dari jawabannya.',
						note: 'Dispesifikasikan penuh, jadi tak ada yang diserahkan pada mesin.'
					}
				]
			},
			coordination: {
				label: 'Bagaimana orang asing bekerja sama',
				more: 'Model kepercayaan selengkapnya →',
				beats: [
					{
						h: 'Reputasi lebih dulu.',
						p: '<strong>Kepercayaan tidak pernah diandaikan antar pihak.</strong> Node tidak mempercayai node lain; kamu tidak secara bawaan mempercayai sebuah service maupun node yang menjalankannya; node pun tak harus mempercayai service yang dieksekusinya. Satu arah yang memang berlaku justru kebalikannya: sebuah service bisa mempercayai node-nya, karena pihak yang memutuskan menjalankannya sudah memilih node itu. Jadi tak ada yang dimulai dengan jabat tangan; semuanya dimulai dengan penelusuran: reputasi adalah <strong>catatan di ledger</strong>, opini alih-alih vonis, ditimbang tiap pelaku menurut sumber yang sudah ia percayai.'
					},
					{
						h: 'Lalu kamu membayar untuk sebuah janji sumber daya.',
						p: 'Baru setelah catatannya cocok, ada yang bergerak. Pemohon membayar <strong>di muka</strong>, dan yang ia beli adalah sebuah janji: <strong>sekian komputasi, selama sekian lama</strong>. Mekanisme pembayaran berada <strong>di luar arsitektur inti</strong>, jadi tak ada ledger tertentu yang dipatri di dalamnya.'
					},
					{
						h: 'Jaminan node adalah reputasinya.',
						p: 'Tak ada yang memaksanya menepati janji itu. Yang menahannya adalah bahwa <strong>hasilnya dituliskan kembali ke ledger</strong> — dan node yang catatannya menyebut ia menerima bayaran lalu kurang menyampaikan akan berhenti dipilih. Tiap pihak punya kepentingan tetap agar orang asing berikutnya menyukai apa yang ia baca.',
						note: 'Periksa · bayar · antarkan · catat. Lalu berputar lagi.'
					}
				]
			},
			'core-principles': {
				label: 'Aturan yang dipegangnya',
				beats: [
					{
						h: 'Semua itu bukan daftar fitur.',
						p: 'Jaringan tanpa protokol yang harus disepakati, layanan yang tersegel dari mesin yang menjalankannya, jaringan yang dideklarasikan di muka, pembayaran sebelum eksekusi — masing-masing adalah sebuah <strong>konsekuensi</strong>. Tiga komitmen menghasilkan semuanya, dan ketiganya saling menopang.'
					},
					{
						h: 'Desentralisasi.',
						p: 'Tidak ada <strong>titik kendali maupun titik kegagalan tunggal</strong>. Node berkomunikasi dan berkoordinasi secara dinamis, tanpa siapa pun di tengah untuk dimintai izin — itulah sebabnya sejak awal tidak ada protokol yang perlu disepakati.'
					},
					{
						h: 'Kesederhanaan.',
						p: '<strong>Aturan yang minimalis</strong> untuk menekan kerumitan, sehingga setiap komponen tetap cukup kecil untuk dipahami dan dirawat sendiri. Sebuah layanan adalah sebuah kontainer, sebuah antarmuka, dan sebuah cakupan jaringan — hanya itu.'
					},
					{
						h: 'Determinisme.',
						p: 'Layanan dispesifikasikan cukup lengkap untuk <strong>mereproduksi hasilnya</strong> lintas waktu dan lintas mesin. Masukan sama, keluaran sama, di mana pun dan kapan pun dijalankan — itulah yang membuat reputasi yang dicatat setahun lalu masih layak dibaca hari ini.',
						note: 'Hilangkan salah satu dari ketiganya, dan dua sisanya nyaris tak berarti lagi.'
					}
				]
			}
		},
		roles: {
			eyebrow: 'Pilih jalan masukmu',
			heading: 'Kamu yang mana?',
			intro: 'Sebagai pengguna, kita bisa memainkan tiga jenis peran dalam ekosistem ini. Masing-masing punya jalan masuknya sendiri.',
			items: [
				{
					eyebrow: 'Peran 01',
					title: 'Pengelola node',
					lede: 'Mirip penambang di sistem blockchain, pengelola node menyediakan sumber daya komputasi bagi jaringan. Mereka menjalankan service yang diminta pengguna dengan imbalan bayaran, tanpa perlu memahami fungsi spesifik service tersebut.',
					points: [
						'Menyediakan sumber daya perangkat keras',
						'Menjalankan service saat diminta',
						'Menerima kompensasi atas sumber daya'
					],
					primary: 'Sewakan PC-mu',
					secondary: 'Jalankan node'
				},
				{
					eyebrow: 'Peran 02',
					title: 'Pengembang service',
					lede: 'Pengembang membuat service yang bisa berjalan di node kompatibel mana pun di jaringan. Mereka fokus membangun fungsionalitas tanpa memusingkan detail infrastruktur di bawahnya.',
					points: [
						'Merancang spesifikasi service',
						'Membangun aplikasi deterministik',
						'Mendistribusikan service ke node'
					],
					primary: 'Bangun di Celaut',
					secondary: 'Jelajahi Celaut Registry'
				},
				{
					eyebrow: 'Peran 03',
					title: 'Pengguna service',
					lede: 'Pengguna akhir menjalankan service di node, dan membayar sumber daya komputasi yang dipakai.',
					points: [
						'Meminta eksekusi service',
						'Membayar sumber daya komputasi',
						'Memakai keluaran service'
					],
					primary: 'Gunakan jaringannya',
					secondary: 'Jelajahi Celaut Registry'
				}
			]
		},
		principles: {
			items: [
				{
					title: 'Desentralisasi'
				},
				{
					title: 'Kesederhanaan'
				},
				{
					title: 'Determinisme'
				}
			]
		},
		whatIsNot: {
			eyebrow: 'Salah kaprah yang umum',
			heading: 'Yang bukan Celaut',
			intro: 'Arsitektur ini cukup dekat dengan beberapa hal yang sudah akrab sehingga mudah dikira sama. Ada baiknya kita presisi soal perbedaannya.',
			items: [
				{
					title: 'Bukan satu jaringan tunggal',
					body: 'Celaut mendefinisikan <strong>arsitektur yang fleksibel</strong>, bukan satu jaringan yang sudah ditentukan. Jaringan dominan mungkin saja muncul, tetapi sistemnya mendukung banyak bentuk peer-to-peer alih-alih mendikte satu bentuk saja.'
				},
				{
					title: 'Bukan tumpukan protokol yang lengkap',
					body: 'Ia menyediakan <strong>prinsip inti</strong> untuk membangun tumpukan distribusi komputasi, bukan tumpukan penuh yang serba menentukan. Implementasi saat ini bersandar pada komponen seperti gRPC dan Ergo, dan itu pilihan yang bisa ditukar.'
				},
				{
					title: 'Bukan proyek blockchain',
					body: 'Celaut <strong>tidak punya mata uang kripto sendiri</strong> dan tidak punya DAO. Ia memang memakai teknologi blockchain di tempat yang memang pantas — mencatat reputasi, menyelesaikan pembayaran antar orang asing — tanpa mengadopsi ekosistem luas di sekitarnya.'
				}
			]
		},
		implementations: {
			eyebrow: 'Perangkat lunaknya',
			heading: "Dua bagian, dua peran",
			intro: "Nodo menyediakan mesinnya. Superapp menaruh Celaut di tangan Anda. Arsitekturnya adalah spesifikasi terbuka: siapa pun bisa menulis node atau klien sendiri.",
			items: [
				{
					name: 'Nodo',
					stage: "Alfa",
					role: "Node · menjalankan layanan",
					body: "Menjadikan komputer Anda bagian dari jaringan. Ini adalah implementasi acuan, ditulis dalam Python3 dan Rust.",
					features: [
						"Menjalankan layanan di microVM, secara lokal atau dengan mendelegasikannya ke node lain",
						"Menetapkan harga tiap sumber daya: CPU, memori, disk, dan lalu lintas data",
						"Dibayar dan membayar dengan <a href=\"https://ergo-basics.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">Ergo</a> atau Bitcoin",
						"Memilih mitra kerja berdasarkan harga dan reputasi"
					],
					platforms: "Linux · Windows 11",
					cta: "Instal Nodo"
				},
				{
					name: 'Superapp',
					stage: "Alfa",
					role: "Klien · menggunakan layanan",
					body: "Gunakan layanan Celaut tanpa perantara. Terhubung ke node sebagai klien dan membayarnya dari dompetnya sendiri.",
					features: [
						"Mengobrol dengan layanan dan mengirim berkas",
						"Ambil keputusan cepat dengan menggeser kartu",
						"Memilih node berdasarkan harga dan reputasi",
						"Dompet Ergo dan Bitcoin bawaan",
						"Koneksi opsional lewat Tor"
					],
					platforms: "Android · Linux · macOS · iOS (IPA tanpa tanda tangan)",
					cta: "Unduh"
				}
			],
			link: "Superapp menemukan node, membayarnya, lalu membuka layanan. Nodo menjalankannya, atau mendelegasikannya ke node lain.",
			note: 'Tidak ada satu pun di sini yang menjadi pengganti sementara bagi sesuatu yang sudah berjalan di tempat lain. Yang berjalan, berjalan; yang tidak, mengatakannya.'
		},
		applications: {
			eyebrow: 'Di mana ia sudah berjalan',
			heading: 'Dampak dan penerapan di dunia nyata',
			intro: 'Arsitektur ini bukan eksperimen pikiran. Ia dipakai pada dua jarak yang berbeda — sebagai lapisannya sendiri, dan sebagai fondasi di bawah sesuatu yang punya alasan sendiri untuk ada.',
			layerHeading: 'Arsitektur yang dinyalakan',
			layerTag: 'Lapisannya sendiri',
			layerIntro: 'Keduanya bukan aplikasi yang dibangun di atas Celaut. Keduanya <strong>adalah</strong> Celaut, begitu node benar-benar berjalan.',
			layer: [
				{
					name: 'DePIN',
					body: 'Siapa pun bisa menjalankan node Celaut dan menjadi bagian dari jaringan infrastruktur fisik terdesentralisasi. Setiap node menemukan peer, mengeksekusi dan mengorkestrasi layanan, serta mengelola dependensinya — mengubah komputer biasa menjadi komputasi bersama yang tahan sensor. Ini jaringannya sendiri, bukan produk di atasnya.'
				},
				{
					name: 'Celaut Registry',
					body: 'Registri sepenuhnya on-chain dan tanpa server, dengan masalah sebagai tokoh utamanya. Alih-alih memburu layanan, agen mencari sebuah tujuan dan menemukan layanan yang menutupinya, lengkap dengan benchmark nyata dan peringkat berbasis reputasi. Inilah cara lapisan reputasi paradigma benar-benar dijangkau — di atas Ergo, dengan taruhan yang nyata: tak seorang pun bisa nyampah tanpa mempertaruhkan reputasinya.'
				}
			],
			builtOnHeading: 'Dibangun di atasnya',
			builtOnTag: 'Proyek independen',
			builtOnIntro: 'Satu langkah lebih jauh: sebuah produk dengan tujuan dan penggunanya sendiri, yang kebetulan dirakit dari layanan-layanan Celaut. Ia akan tetap masuk akal seandainya dibangun ulang di atas hal lain — dan justru itulah yang menjadikannya bukti.',
			builtOn: {
				name: 'Game of Prompts',
				body: [
					'Platform kompetitif tempat kreator merancang <strong>game-service</strong> yang menilai robot yang memainkannya, dan pemain menulis <strong>solver-service</strong> yang berusaha memaksimalkan skornya.',
					'Service-nya mengikuti paradigma Celaut, dan seluruh sistemnya memakai blockchain Ergo untuk mencatat hasil dan mentransfer hadiah.'
				]
			},
			ergoDocs: 'Dokumentasi Ergo',
			formalPaper: 'Makalah formal'
		}
	},
	depin: {
		meta: {
			title: 'Sewakan PC-mu — Celaut DePIN',
			description: 'Jual sumber daya komputermu saat sedang tak kamu pakai. Lapisan DePIN Celaut sepenuhnya peer-to-peer, membiarkanmu menetapkan harga komputasi berdasarkan biaya listrikmu, dan mengisolasi tiap beban kerja di dalam microVM.'
		},
		topbarTitle: 'Sewakan PC-mu',
		index: {
			sections: {
				rent: 'Idenya',
				p2p: 'Peer-to-peer',
				electricity: 'Tagihan listrikmu',
				isolation: 'Isolasi',
				payoff: 'Apa yang kamu dapat',
				responsibilities: 'Apa yang node lakukan',
				steps: 'Dari pasang ke penghasilan',
				roles: 'Sisi seberang',
				cta: 'Mulai'
			}
		},
		hero: {
			eyebrow: 'Celaut DePIN',
			title: 'Sewakan PC-mu.',
			tagline: 'Jual sumber daya komputermu saat sedang tak kamu pakai.',
			lede: 'Mesinmu menganggur sebagian besar hari. Celaut mengubah kapasitas menganggur itu menjadi sesuatu yang orang mau bayar — langsung, sesuai syaratmu, dengan tiap beban kerja tersegel jauh dari sistemmu.',
			actions: [
				'Mulai sewakan PC-mu',
				'Lihat cara kerjanya'
			],
			stats: [
				{
					value: '100%',
					label: 'peer-to-peer — tanpa perusahaan di tengah'
				},
				{
					value: 'Kamu',
					label: 'yang menetapkan harga, dengan tagihan listrik ikut dihitung'
				},
				{
					value: 'microVM',
					label: 'isolasi untuk tiap beban kerja yang kamu tampung'
				}
			]
		},
		scenes: {
			rent: {
				label: 'Idenya',
				beats: [
					{
						h: 'PC-mu sedang menganggur saat ini.',
						p: 'Kebanyakan mesin pribadi tak terpakai sepanjang sebagian besar hari. Itu perangkat keras sungguhan — inti prosesor, memori, disk — yang sama sekali tak melakukan apa-apa.'
					},
					{
						h: 'Jual yang tak kamu pakai.',
						p: 'Celaut memotong mesinmu menjadi <strong>kapasitas yang bisa kamu sewakan</strong>. Kamu menentukan berapa banyak yang diserahkan ke jaringan dan berapa yang tetap jadi milikmu — sisa mesinnya bekerja persis seperti biasa.'
					},
					{
						h: 'Dibayar untuk pekerjaan yang dilakukannya.',
						p: `Rekan yang butuh komputasi menemukan node-mu, menyepakati harga langsung dengannya, dan membayar per eksekusi. <strong>Pembayaran diselesaikan di <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Ergo</a> — ERG atau token-tokennya — atau di Bitcoin</strong> seiring tiap pekerjaan rampung.`,
						note: 'Tanpa pusat data. Tanpa perantara. Tanpa menunggu pencairan bulanan.'
					}
				]
			},
			p2p: {
				label: 'Keunggulan 01',
				beats: [
					{
						h: 'Sepenuhnya peer-to-peer.',
						p: 'Setiap platform &ldquo;sewakan perangkat kerasmu&rdquo; yang lain menaruh sebuah perusahaan di tengah. Ia memegang pasarnya, mengambil potongannya, menetapkan aturannya, dan bisa mengeluarkanmu dari jaringannya kapan saja.'
					},
					{
						h: 'Tak ada siapa pun di tengah.',
						p: 'Celaut <strong>tak punya yayasan maupun perusahaan</strong> yang duduk di antara kedua pihak. Node-mu dan rekan yang menginginkan komputasi berbicara <strong>langsung</strong> satu sama lain — penemuan, negosiasi, eksekusi, penyelesaian.'
					},
					{
						h: 'Artinya tak ada yang bisa memutusmu.',
						p: 'Tak ada akun untuk ditangguhkan, tak ada syarat yang berubah di bawahmu, tak ada biaya yang diam-diam membesar. Interaksinya <strong>sepenuhnya peer-to-peer</strong>, jadi satu-satunya yang jadi sandaran tiap pihak adalah pihak lainnya.',
						note: 'Tak ada yang perlu didaftari. Tak ada tempat untuk mendepakmu.'
					}
				]
			},
			electricity: {
				label: 'Keunggulan 02',
				beats: [
					{
						h: 'Komputasi tak gratis untuk diberikan.',
						p: 'Menyalakan mesinmu memakan listrik, dan biayanya tak rata — ia bergerak sepanjang hari dan berbeda tergantung di mana kamu tinggal.'
					},
					{
						h: 'Masukkan ke dalam harga.',
						p: 'Celaut membiarkanmu <strong>secara opsional memasukkan biaya listrik</strong> ke dalam harga yang kamu tetapkan untuk komputasimu. Node-mu menghargai pekerjaan dengan tagihan listrik ikut dalam persamaan, jadi menyewakan kapasitas tak pernah diam-diam merugikanmu.'
					},
					{
						h: 'Dan tentukan kapan kamu buka.',
						p: '<strong>Ketersediaan dan lama jalan juga kamu yang atur.</strong> Sewakan mesin hanya pada malam hari saat listrik termurah, batasi berapa lama satu pekerjaan boleh berjalan, atau matikan sepenuhnya — jaringan tinggal mengalihkannya ke tempat lain.',
						note: 'Tarifmu. Jammu. Marginmu.'
					}
				]
			},
			isolation: {
				label: 'Keunggulan 03',
				beats: [
					{
						h: 'Kode siapa yang berjalan di PC-ku?',
						p: 'Itu pertanyaan pertama siapa pun yang berpikir waras. Menyewakan mesinmu tak boleh berarti menyerahkan kuncinya kepada orang asing.'
					},
					{
						h: 'Isolasi eksekusi penuh.',
						p: 'Tiap beban kerja berjalan tersegel di dalam <strong>microVM</strong>-nya sendiri — mesin virtual sungguhan dengan kernel sendiri dan batas yang ditegakkan perangkat keras, bukan kontainer berbagi kernel. Ia tak bisa melihat berkasmu, jaringanmu, atau beban kerja lain di mesin itu.'
					},
					{
						h: 'Teknologi yang sama dengan yang dipakai cloud besar.',
						p: 'microVM adalah yang dipakai <strong>penyedia cloud besar</strong> untuk menjalankan kode tak tepercaya dari jutaan orang asing di perangkat keras bersama. Celaut menaruh model isolasi yang sama di mejamu — jaminannya bukan janji, melainkan arsitekturnya.',
						note: 'Pekerjaan selesai, VM dihancurkan. Tak ada yang tersisa.'
					}
				]
			}
		},
		payoff: {
			heading: 'Apa yang benar-benar kamu dapat',
			items: [
				{
					title: 'Perangkat keras menganggur, jadi bekerja',
					body: 'Rig gaming yang tidur pukul 3 pagi, workstation yang nganggur di akhir pekan, satu kotak cadangan di lemari. Kalau bisa menjalankan nodo, ia bisa menghasilkan.'
				},
				{
					title: 'Kamu yang menetapkan syarat',
					body: 'Harga per satuan komputasi, jam berapa kamu tersedia, seberapa banyak mesin yang mau kamu serahkan. Semuanya bisa kamu ubah kapan saja.'
				},
				{
					title: 'Dibayar di muka',
					body: `Sebuah node dibayar lebih dulu untuk janji sumber daya — di <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Ergo</a> (ERG dan token-tokennya) atau di Bitcoin, tanpa faktur, tanpa jadwal pencairan platform, tanpa ambang minimum. Reputasi adalah jaminan bahwa ia akan menyampaikan.`
				},
				{
					title: 'Tak ada yang perlu dipercaya',
					body: 'Service dialamatkan berdasarkan isinya: pemohon mendapat persis perangkat lunak yang ia minta, dan kamu menjalankannya tanpa perlu memeriksanya atau menjaminnya.'
				},
				{
					title: 'Berkasmu tetap milikmu',
					body: 'Sebuah beban kerja hidup di microVM-nya sendiri dengan kernel sendiri. Ia tak pernah melihat diskmu, jaringanmu, atau apa pun yang lain di mesin itu.'
				},
				{
					title: 'Pergi kapan saja',
					body: 'Hentikan node-nya dan jaringan akan memutar melewatimu. Tak ada kontrak, tak ada keterikatan, dan tak ada siapa pun untuk dimintai izin.'
				}
			]
		},
		responsibilities: {
			heading: 'Apa yang sebenarnya dikerjakan node di mesinmu',
			intro: 'Node adalah <strong>komputer atau perangkat</strong> yang berkomunikasi dengan peer dan mengelola eksekusi layanan. Paradigma memberinya empat tugas, dan tidak menempatkan koordinator apa pun di atasnya.',
			items: [
				{
					title: 'Eksekusi service',
					body: 'Ia menegosiasikan biaya eksekusi dengan rekan-rekannya dan memutuskan apakah menjalankan service secara lokal atau mendelegasikannya, agar sumber daya mengalir ke tempat termurah.'
				},
				{
					title: 'Komunikasi',
					body: 'Ia menyatakan antarmuka yang didukung dan metode pembayaran yang diterima saat berkontak, dan itulah yang membuat protokol bisa berkembang tanpa kesepakatan sebelumnya.'
				},
				{
					title: 'Keamanan',
					body: 'Ia menerbitkan dan mengelola alamat serta token autentikasi yang menjadi identitas tiap interaksi service.'
				},
				{
					title: 'Dependensi',
					body: 'Ia memastikan sebuah service bisa menjangkau apa yang dibutuhkannya, di mana pun dependensi itu kebetulan berjalan di jaringan.'
				}
			],
			note: 'Tak satu pun dari itu menuntut pengetahuan tentang untuk apa perangkat lunak yang dijalankannya.'
		},
		steps: {
			heading: 'Dari pasang sampai penghasilan',
			items: [
				{
					title: 'Pasang nodo',
					body: 'Satu perintah di Linux, satu installer di Windows. Mesinmu bergabung ke jaringan dan mulai menemukan rekan-rekannya.'
				},
				{
					title: 'Tetapkan harga dan jammu',
					body: 'Beri tahu node berapa biaya komputasimu — termasuk listrik kalau mau ikut dihitung — dan kapan ia tersedia.'
				},
				{
					title: 'Terima pekerjaan',
					body: 'Rekan bernegosiasi langsung dengan node-mu. Beban kerja yang diterima berjalan tersegel di dalam microVM, terisolasi dari segala hal lain.'
				},
				{
					title: 'Dapatkan bayaran',
					body: `Pembayaran ditarik di muka di <a href="https://ergo-basics.github.io/" target="_blank" rel="noopener noreferrer">Ergo</a> atau Bitcoin; reputasi dicatat seiring pekerjaan ditunaikan. Kontribusi diganjar; hasilnya tetap bisa diaudit.`
				}
			]
		},
		roles: {
			heading: 'Sisi lain dari pertukaran ini',
			intro: 'Menyewakan PC-mu adalah separuh dari jaringan. Separuh lainnya adalah bisa <em>memakainya</em> — dan sifat-sifat yang melindungimu sebagai host itulah yang membuat jaringan ini layak dibeli.',
			items: [
				{
					title: 'Pengembang',
					body: 'Kirim program sekali sebagai service tersegel yang dialamatkan berdasarkan isinya, lalu biarkan jaringan menampung, menemukan, dan menskalakannya. Reproduktibilitas datang dari rancangannya, bukan dari SLA penyedia.',
					link: 'Untuk pengembang →'
				},
				{
					title: 'Agen &amp; pengguna',
					body: 'Minta service berdasarkan masalah yang dipecahkannya dan bayar per eksekusi. Tanpa akun cloud, tanpa keterikatan — dan segelnya membuktikan kamu mendapat persis perangkat lunak yang kamu minta.',
					link: 'Untuk pengguna akhir →'
				},
				{
					title: 'Host',
					body: 'Itu kamu. Sumbangkan perangkat keras apa pun yang kamu punya; lapisan virtualisasi node berarti beban kerja tetap mendarat di tempat yang cocok, bahkan lintas arsitektur CPU.'
				}
			]
		},
		cta: {
			heading: 'Nyalakan mesin menganggurmu.',
			body: 'Memasang node cuma butuh satu perintah. Itulah cara tercepat melihat berapa nilai perangkat kerasmu saat sedang tak melakukan apa-apa.',
			actions: [
				'Jalankan node',
				'Baca paradigmanya'
			]
		}
	},
	developers: {
		meta: {
			title: 'Untuk pengembang — Bangun sekali, jalan di mana saja | Celaut',
			description: 'Bangun service Celaut: tentukan BOX, API, dan cakupan NET, serahkan ke satu node, lalu biarkan jaringan mendistribusikan dan menjalankannya. Tanpa infrastruktur, tanpa konfigurasi, tanpa platform di tengah.'
		},
		topbarTitle: 'Untuk pengembang',
		index: {
			sections: {
				spec: 'Idenya',
				agnostic: 'Jalan di mana saja',
				distribute: 'Distribusi',
				compose: 'Komposisi',
				payoff: 'Apa yang kamu dapat',
				distribution: 'Cara ia menyebar',
				steps: 'Dari kode ke jaringan',
				tradeoffs: 'Pertukarannya',
				roles: 'Yang lain',
				cta: 'Mulai'
			}
		},
		hero: {
			eyebrow: 'Pengembang service',
			title: 'Bangun sekali saja.',
			tagline: 'Lalu berhenti memikirkan di mana ia berjalan.',
			lede: 'Service Celaut bukan sebuah deployment — ia sebuah spesifikasi. Uraikan lingkungannya, antarmukanya, dan cakupan jaringannya, serahkan ke satu node, dan jaringan mengurus sisanya.',
			actions: [
				'Jelajahi Celaut Registry',
				'Lihat cara kerjanya'
			],
			stats: [
				{
					value: 'BOX · API · NET',
					label: 'tiga komponen — itu seluruh spesifikasinya'
				},
				{
					value: 'Tanpa DevOps',
					label: 'node menangani eksekusi; tak ada akun cloud untuk dibuka'
				},
				{
					value: 'Deterministik',
					label: 'masukan sama, keluaran sama, di node mana pun, kapan pun'
				}
			]
		},
		scenes: {
			spec: {
				label: 'Idenya',
				beats: [
					{
						h: 'Kamu tak men-deploy. Kamu menspesifikasikan.',
						p: 'Tak ada server untuk disiapkan, tak ada image untuk didorong, tak ada pipeline yang harus dijaga tetap hijau. Sebuah service di Celaut adalah deskripsi tertulis tentang apa yang ia butuhkan untuk berjalan.'
					},
					{
						h: 'Tiga komponen. Itu saja semuanya.',
						p: '<strong>BOX</strong> menguraikan lingkungan eksekusi — arsitektur, sistem berkas, variabel lingkungan, entrypoint, konfigurasi. Ia menentukan seluruh struktur berkas secara langsung, alih-alih menunjuk ke image eksternal, dan itulah yang menjaga eksekusi tetap bisa direproduksi.'
					},
					{
						h: 'Dan bagaimana dunia menjangkaunya.',
						p: '<strong>API</strong> mendefinisikan bagaimana klien dan service lain berbicara dengannya, ditambah metode pembayaran yang diterima dan biayanya. <strong>NET</strong> menyebutkan jaringan eksternal yang akan dijangkaunya — secara bawaan sebuah service terisolasi, dan apa pun yang lebih luas dideklarasikan di dalam spesifikasinya sendiri, jadi pengguna tahu sejak awal ke mana ia bisa pergi.',
						note: 'Portabel, dapat direproduksi, bebas dependensi pihak ketiga.'
					}
				]
			},
			agnostic: {
				label: 'Keunggulan 01',
				beats: [
					{
						h: 'Apa pun yang kamu tulis, ia dikirim dengan cara yang sama.',
						p: 'Celaut tak memintamu mengadopsi framework, runtime, atau SDK. Ia meminta sebuah sistem berkas dan sebuah entrypoint.'
					},
					{
						h: 'Node pun tak peduli.',
						p: 'Service mengikuti <strong>prinsip kotak hitam</strong>: mereka beroperasi terlepas dari detail node yang menjalankannya, dan node menjalankannya tanpa perlu memahami apa yang mereka lakukan.'
					},
					{
						h: 'Jadi node kompatibel mana pun akan menerimanya.',
						p: 'BOX menyatakan mikroarsitektur yang ia tuju, jadi node tahu apakah mereka cocok. Selebihnya, <strong>service-mu bisa dijalankan siapa saja di node kompatibel mana pun</strong> — itulah seluruh kontraknya.',
						note: 'Tanpa keterikatan, karena tak ada yang bisa mengikat.'
					}
				]
			},
			distribute: {
				label: 'Keunggulan 02',
				beats: [
					{
						h: 'Serahkan ke satu node.',
						p: 'Kamu tak menerbitkan ke toko dan tak menunggu tinjauan. Pengembang hanya perlu <strong>mengirim service ke satu node atau lebih</strong>.'
					},
					{
						h: 'Jaringan membawanya dari sana.',
						p: 'Node-node itu menangani <strong>penyebaran service ke node lain</strong>. Tak ada registri service pusat — service menyebar peer-to-peer, jadi tak ada titik gagal tunggal dan tak ada penjaga gerbang yang memutuskan apakah kamu boleh masuk.'
					},
					{
						h: 'Bisa ditemukan, kalau kamu mau.',
						p: 'Node juga bisa <strong>mengunggah service ke sistem reputasi</strong>, agar pengguna dan service lain bisa menilai apakah dan kapan memakainya. Service bisa dideklarasikan di registri blockchain — seperti <strong>Sigma Reputation System</strong> di Ergo — untuk meningkatkan visibilitas dan kepercayaan.',
						note: 'Tak ada yang perlu didaftari. Tak ada yang mengambil potongan.'
					}
				]
			},
			compose: {
				label: 'Keunggulan 03',
				beats: [
					{
						h: 'Service yang memanggil service.',
						p: 'Sebuah service bisa meminta eksekusi service lain — <strong>service anaknya</strong> — lewat node yang menjalankannya. Alur kerja rumit dibangun lewat komposisi, bukan lewat konfigurasi orkestrasi.'
					},
					{
						h: 'Node memutuskan di mana mereka mendarat.',
						p: 'Node mengelola instans service dan memutuskan apakah menjalankannya secara lokal atau menyebar bebannya ke rekan-rekannya. Dependensi adalah urusan node — ia memastikan service bisa menjangkau apa yang dibutuhkan di seluruh jaringan.'
					},
					{
						h: 'Dan kamu tak pernah tahu di mana.',
						p: '<strong>Service induk tidak tahu di mana dependensinya dijalankan.</strong> Tiap anak hanya menyatakan sumber daya yang ia butuhkan. Kamu menulis komposisinya; jaringan yang memecahkan penempatannya.',
						note: 'Tak ada penjadwal untuk dikonfigurasi. Tak ada topologi untuk dirawat.'
					}
				]
			}
		},
		payoff: {
			heading: 'Apa yang diberikan arsitektur ini padamu',
			items: [
				{
					title: 'Spesifikasikan, jangan deploy',
					body: 'Sebuah service adalah BOX (arsitektur, sistem berkas, lingkungan, entrypoint, konfigurasi), sebuah API, dan cakupan NET. Tuliskan itu dan kamu selesai — tak ada langkah deployment yang harus kamu urus.'
				},
				{
					title: 'Mandiri sejak konstruksi',
					body: 'BOX menguraikan seluruh struktur berkas yang dibutuhkan service, alih-alih menunjuk ke image atau repositori eksternal. Tak ada registri pihak ketiga yang bisa lenyap di bawahmu.'
				},
				{
					title: 'Kotak hitam, memang disengaja',
					body: 'Service beroperasi terlepas dari node yang menjalankannya. Kamu tak pernah menulis untuk lingkungan sebuah node, karena kamu tak pernah diberi tahu lingkungannya seperti apa.'
				},
				{
					title: 'Dapat direproduksi, bukan sekadar &ldquo;semampunya&rdquo;',
					body: 'Dengan masukan yang sama, sebuah service selalu menghasilkan keluaran yang sama, terlepas dari di mana atau kapan ia berjalan. Di sini determinisme adalah sifat arsitektural, bukan janji penyedia.'
				},
				{
					title: 'Komposisi tanpa orkestrasi',
					body: 'Sebuah service bisa meminta eksekusi service anak lewat node-nya. Induknya tak tahu di mana mereka berjalan; masing-masing hanya menyatakan sumber daya yang dibutuhkan.'
				},
				{
					title: 'Reputasi yang bisa kamu kumpulkan',
					body: 'Karena sebuah service bersifat deterministik dan terisolasi secara bawaan, bukti reputasi yang dicatat beberapa waktu lalu masih mengatakan sesuatu yang benar tentangnya hari ini.'
				}
			]
		},
		steps: {
			heading: 'Dari kode sampai berjalan di jaringan',
			items: [
				{
					title: 'Tulis service-nya',
					body: 'Bahasa apa pun, tumpukan apa pun. Yang penting adalah sistem berkas yang ia butuhkan dan perintah yang menjalankannya — bukan framework yang kamu pilih.'
				},
				{
					title: 'Tentukan BOX, API, dan NET',
					body: 'Deklarasikan lingkungannya, bagaimana pemanggil berbicara dengan service, dan akses jaringan eksternal apa (kalau ada) yang boleh ia minta.'
				},
				{
					title: 'Kirim ke sebuah node',
					body: 'Satu node sudah cukup. Ia menyebarkan service ke node lain dan bisa menerbitkannya ke sistem reputasi agar pengguna dan service lain bisa menemukannya.'
				},
				{
					title: 'Biarkan jaringan menjalankannya',
					body: 'Node menegosiasikan biaya dan memutuskan di mana tiap instans dijalankan. Kamu tak ada dalam lingkaran itu, dan tak punya infrastruktur untuk dijaga tetap hidup.'
				}
			]
		},
		distribution: {
			heading: 'Bagaimana sebuah layanan benar-benar menyebar',
			intro: 'Tidak ada toko tempat menerbitkan dan tidak ada peninjauan yang perlu ditunggu. Layanan diserahkan ke satu node, dan jaringan membawanya dari sana — secara bawaan off-chain, dan on-chain jika mau.',
			items: [
				{
					title: 'Peer-to-peer secara bawaan',
					body: 'Celaut <strong>tak punya registri service pusat</strong>. Service menyebar antar node secara peer-to-peer, jadi bisa ditemukan langsung — dan tak ada penjaga gerbang yang memutuskan apakah kamu boleh masuk.'
				},
				{
					title: 'Di registri, bila memang sepadan',
					body: 'Service juga bisa dideklarasikan pada blockchain yang mengimplementasikan registri — seperti <strong>Sigma Reputation System</strong> di Ergo — ketika visibilitas dan jejak yang bisa diaudit lebih berharga daripada tetap sepenuhnya off-chain.'
				}
			]
		},
		tradeoffs: {
			heading: 'Pertukaran yang sebenarnya kamu lakukan',
			intro: 'Hari ini, mengirim perangkat lunak berarti memilih antara menampungnya sendiri atau meminta orang menjalankannya sendiri. Kedua pilihan itu ada harganya. Klaim Celaut sempit dan spesifik: ia mengambil kelebihan keduanya tanpa kekurangannya — dengan harga kendalimu atas service yang sedang berjalan.',
			items: [
				{
					label: 'Layanan web yang ditampung sendiri',
					good: 'Pengguna tak butuh infrastruktur dan tak perlu konfigurasi.',
					bad: 'Kamu tak bisa membuktikan bahwa sistemnya tak berubah, dan pengguna harus percaya begitu saja bahwa data permintaan mereka tak disalahgunakan.'
				},
				{
					label: 'Kode sumber yang mereka jalankan sendiri',
					good: 'Deterministik — setelah diunduh, kamu tak bisa mengubahnya di bawah mereka — dan data permintaan mereka tak pernah sampai kepadamu.',
					bad: 'Mereka butuh perangkat keras yang mumpuni dan harus bertahan melewati konfigurasinya, dan di situlah kebanyakan orang menyerah.'
				},
				{
					label: 'Sebuah service Celaut',
					good: 'Tak ada infrastruktur untuk dikelola dan tak ada yang perlu dikonfigurasi, karena spesifikasinya sudah mencakup kontainer, arsitektur, kebutuhan jaringan, dan antarmukanya.',
					bad: 'Kamu melepas kendali: kamu tak bisa mengubah, mencekik, atau menarik data dari sebuah service begitu ia sudah beredar. Justru itulah intinya.',
					highlight: true
				}
			]
		},
		roles: {
			heading: 'Sisa jaringannya',
			intro: 'Service-mu butuh tempat untuk berjalan dan seseorang untuk dilayani. Keduanya juga manusia.',
			items: [
				{
					title: 'Pengelola node',
					body: 'Mereka menyediakan perangkat keras dan menjalankan apa pun yang diminta, tanpa perlu memahami apa yang dilakukan service-mu, dengan imbalan bayaran.',
					link: 'Sewakan PC-mu →'
				},
				{
					title: 'Pengguna akhir',
					body: 'Mereka menjalankan service di node dan membayar sumber daya komputasi yang dipakai — dan bisa memverifikasi bahwa yang berjalan persis seperti yang diuraikan spesifikasinya.',
					link: 'Untuk pengguna akhir →'
				},
				{
					title: 'Paradigmanya',
					body: 'Arsitektur lengkapnya: node, service, spesifikasi, koordinasi lewat sistem reputasi dan pembayaran, dan mengapa semua itu perlu.',
					link: 'Baca makalahnya →'
				}
			]
		},
		cta: {
			heading: 'Mulailah dari masalahnya.',
			body: 'Celaut Registry adalah registri di mana masalah menjadi tokoh utamanya: cari sebuah tujuan, lalu temukan service yang menutupinya, tolok ukurnya, dan reputasinya. Inilah jalan terpendek dari &ldquo;apa yang harus kubangun&rdquo; ke &ldquo;siapa yang membutuhkannya&rdquo;.',
			actions: [
				'Jelajahi Celaut Registry',
				'Baca paradigmanya'
			]
		}
	},
	users: {
		meta: {
			title: 'Untuk pengguna akhir — Jalankan, bayar yang terpakai | Celaut',
			description: 'Jalankan service di node Celaut dan bayar hanya sumber daya komputasi yang dipakai. Tanpa akun, tanpa langganan, tanpa platform di tengah — service berjalan terisolasi dan deterministik, jadi kamu mendapat persis yang diuraikan spesifikasinya.'
		},
		topbarTitle: 'Untuk pengguna akhir',
		index: {
			sections: {
				ask: 'Idenya',
				proof: 'Apa yang kembali padamu',
				sealed: 'Tersegel',
				pay: 'Apa yang kamu bayar',
				payoff: 'Apa yang kamu dapat',
				steps: 'Dari permintaan ke hasil',
				tradeoffs: 'Pertukarannya',
				roles: 'Yang lain',
				cta: 'Mulai'
			}
		},
		hero: {
			eyebrow: 'Pengguna service',
			title: 'Jalankan.',
			tagline: 'Bayar yang terpakai. Tak lebih.',
			lede: 'Jalankan sebuah service di node, ambil hasilnya, bayar komputasi yang ia habiskan. Tak ada akun untuk dibuat, tak ada langganan untuk dibatalkan, dan tak ada perusahaan yang duduk antara kamu dan mesin yang mengerjakannya.',
			actions: [
				'Jelajahi Celaut Registry',
				'Lihat cara kerjanya'
			],
			stats: [
				{
					value: 'Tanpa akun',
					label: 'tak ada yang perlu didaftari, tak ada yang bisa mengunci kamu di luar'
				},
				{
					value: 'Per eksekusi',
					label: 'kamu membayar sumber daya komputasi yang benar-benar dipakai'
				},
				{
					value: 'Terisolasi',
					label: 'service berjalan tersegel, dan tak melihat apa pun yang tak diberikan padanya'
				}
			]
		},
		scenes: {
			ask: {
				label: 'Idenya',
				beats: [
					{
						h: 'Tanyakan pada jaringan, bukan pada perusahaan.',
						p: 'Kamu ingin sesuatu dikerjakan — model dijalankan, sekuens dianalisis, bot berdagang, berkas diproses. Hari ini itu berarti memilih penyedia dan membuka akun di sana.'
					},
					{
						h: 'Node menjawab langsung.',
						p: 'Celaut <strong>tak punya registri service pusat</strong>. Service tersebar di antara node secara peer-to-peer, dan node menyatakan antarmuka yang didukung serta <strong>metode pembayaran yang diterima saat berkontak</strong> — jadi tak ada yang perlu disepakati dengan siapa pun sebelumnya.'
					},
					{
						h: 'Kamu berurusan dengan mesin yang mengerjakannya.',
						p: 'Node-mu menegosiasikan biaya eksekusi dengan sebuah rekan, lalu pekerjaannya berjalan. Tak ada <strong>platform di tengah</strong> yang mengambil potongan, menetapkan aturan, atau bisa mengeluarkanmu dari jaringan yang tak pernah kamu masuki.',
						note: 'Tanpa pendaftaran. Tanpa langganan. Tanpa perantara.'
					}
				]
			},
			proof: {
				label: 'Keunggulan 01',
				beats: [
					{
						h: 'Bagaimana kamu tahu apa yang sebenarnya berjalan?',
						p: 'Dengan layanan yang ditampung pihak lain, kamu tak bisa tahu. Operatornya tak bisa membuktikan sistemnya tak berubah — jadi ketika sebuah alat jadi populer, tak ada yang menghalangi performanya diam-diam menurun untuk menghemat biaya.'
					},
					{
						h: 'Di sini, service <em>adalah</em> spesifikasinya.',
						p: 'Sebuah service menentukan seluruh lingkungannya — arsitektur, sistem berkas, entrypoint, konfigurasi. Ubah salah satunya dan ia jadi <strong>service yang berbeda</strong>, bukan pembaruan diam-diam atas yang tadinya kamu pakai.'
					},
					{
						h: 'Jadi hasilnya bisa direproduksi.',
						p: 'Dengan masukan yang sama, sebuah service <strong>selalu menghasilkan keluaran yang sama</strong>, terlepas dari node mana yang menjalankannya atau kapan. Itulah yang membuat catatan reputasi dari berbulan-bulan lalu masih berharga hari ini.',
						note: 'Determinisme adalah jaminannya. Bukan janji — tapi rancangannya.'
					}
				]
			},
			sealed: {
				label: 'Keunggulan 02',
				beats: [
					{
						h: 'Permintaanmu bukan urusan siapa pun.',
						p: 'Saat kamu mengirim beban kerja ke suatu tempat, pertanyaan jujurnya adalah siapa lagi yang bisa melihatnya di sepanjang jalan.'
					},
					{
						h: 'Setiap eksekusi terisolasi.',
						p: 'Node menjalankan service sebagai <strong>instans terisolasi</strong> — mesin virtualnya sendiri. Secara bawaan sebuah service terputus sepenuhnya dari jaringan eksternal, hanya bisa bicara dengan induknya, anak-anaknya, dan node yang menjalankannya.'
					},
					{
						h: 'Dan pengembangnya tak ada di ujung sana.',
						p: '<strong>Pengembang service tak bisa mengendalikan, mengubah, atau menarik data dari sebuah service</strong>, karena mereka tak menguasai node yang menyebarkan dan menjalankannya. Akses jaringan yang lebih luas harus dideklarasikan dalam spesifikasinya, secara terbuka, sebelum kamu pernah menjalankannya.',
						note: 'Terisolasi secara bawaan. Akses diminta, tak pernah diasumsikan.'
					}
				]
			},
			pay: {
				label: 'Keunggulan 03',
				beats: [
					{
						h: 'Kamu membayar sebelum ia berjalan. Titik.',
						p: 'Pengguna menjalankan service di node dan <strong>membayar di muka untuk sebuah janji sumber daya</strong>. Itulah seluruh hubungan komersialnya.'
					},
					{
						h: 'Tak ada yang menumpuk saat kamu menganggur.',
						p: 'Tak ada kursi, tak ada tingkatan, dan tak ada batas bawah bulanan. Pembayaran ditarik <strong>lebih dulu</strong> sebagai imbalan atas sumber daya yang akan dikonsumsi; bukti pembayaran membuka akses. Jaminan node adalah reputasinya, bukan tagihan di akhir.'
					},
					{
						h: 'Dihargai oleh pasar, bukan oleh halaman harga.',
						p: 'Node menetapkan biayanya sendiri dan bersaing di sana, dan <strong>service punya biaya marjinal nol</strong> — biaya menjalankan satu instans ditanggung node — sehingga banyak yang mulai gratis untuk membangun reputasi. Sistem pembayaran berada di luar arsitektur inti, jadi ledger mana yang menyelesaikannya pun tak dipatok.',
						note: 'Bayar per eksekusi. Pergi kapan saja. Tak ada yang perlu dibatalkan.'
					}
				]
			}
		},
		payoff: {
			heading: 'Apa yang benar-benar kamu dapat',
			items: [
				{
					title: 'Tak ada infrastruktur untuk dikelola',
					body: 'Node yang mengurusnya. Tak ada penyedia cloud untuk dipilih, tak ada mesin untuk dijaga tetap hidup, dan tak ada yang perlu terus berjalan di antara pemakaian.'
				},
				{
					title: 'Tanpa konfigurasi',
					body: 'Spesifikasi service sudah mencakup bagaimana kontainernya dibangun, arsitektur yang dibutuhkannya, kebutuhan jaringannya, dan antarmukanya. Tak satu pun dari itu urusanmu.'
				},
				{
					title: 'Pengembangnya tak punya jangkauan',
					body: 'Pengembang service tak bisa mengendalikan, mengubah, atau menarik data dari sebuah service — mereka tak menguasai node yang menyebarkan dan menjalankannya.'
				},
				{
					title: 'Ia tak bisa berubah di bawahmu',
					body: 'Sebuah service bersifat deterministik: masukan yang sama menghasilkan keluaran yang sama, kapan pun dan di mana pun ia berjalan. Tak ada yang bisa diam-diam memburukkannya untuk menghemat biaya.'
				},
				{
					title: 'Dinilai oleh reputasi, bukan peringkat',
					body: 'Reputasi hidup sebagai catatan di sebuah ledger, dan tiap peserta menimbang sumber yang ia percayai. Tak ada halaman depan redaksional yang memutuskan apa yang kamu lihat.'
				},
				{
					title: 'Tak ada tempat untuk mendepakmu',
					body: 'Penemuan berlangsung peer-to-peer tanpa registri pusat, jadi tak ada akun untuk ditangguhkan dan tak ada entri untuk ditarik.'
				}
			]
		},
		steps: {
			heading: 'Dari “aku butuh ini” sampai jadi hasil',
			items: [
				{
					title: 'Temukan service-nya',
					body: 'Cari berdasarkan masalah yang ingin kamu pecahkan. Node menemukan service secara peer-to-peer, dan registri seperti Celaut Registry memetakan masalah ke service yang menutupinya.'
				},
				{
					title: 'Minta sebuah eksekusi',
					body: 'Node-mu berbicara langsung dengan rekan yang bisa menjalankannya. Antarmuka dan metode pembayaran yang diterima dinyatakan saat berkontak, jadi tak ada yang perlu disepakati sebelumnya.'
				},
				{
					title: 'Ia berjalan, tersegel',
					body: 'Node menjalankan service sebagai instans terisolasi — mesin virtualnya sendiri — tanpa akses melebihi yang diminta spesifikasinya.'
				},
				{
					title: 'Bayar di muka',
					body: 'Sebuah node dibayar lebih dulu untuk sebuah janji sumber daya, dengan bukti pembayaran yang membuka akses. Reputasi adalah jaminannya. Tanpa langganan, tanpa minimum, tanpa tagihan berjalan.'
				}
			]
		},
		tradeoffs: {
			heading: 'Dibandingkan dua pilihan yang kamu punya hari ini',
			intro: 'Ambil bot trading sebagai contoh. Saat ini kamu entah menyerahkan portofoliomu ke sebuah layanan web, atau mencari kode sumbernya dan menjalankannya sendiri. Tiap pilihan memberimu satu hal dan mengambil hal lain.',
			items: [
				{
					label: 'Pakai layanan web',
					good: 'Kamu tak menjalankan infrastruktur dan tak mengonfigurasi apa pun.',
					bad: 'Kamu tak bisa menyematkan reputasi padanya, karena operatornya tak bisa membuktikan sistemnya tak berubah — dan tak bisa menjaminmu bahwa data permintaanmu tak disalahgunakan.'
				},
				{
					label: 'Jalankan kode sumbernya sendiri',
					good: 'Ia deterministik, dan pengembangnya tak punya kendali atas data permintaanmu.',
					bad: 'Kamu butuh perangkat keras yang mampu menjalankannya, dan harus berurusan dengan konfigurasinya — yang biasanya jadi titik orang menyerah dan kembali ke pilihan pertama.'
				},
				{
					label: 'Pakai service Celaut',
					good: 'Tanpa infrastruktur, tanpa konfigurasi, dan pengembangnya tetap tak bisa mengendalikan, mengubah, atau menarik data dari service itu.',
					bad: 'Kamu membayar per eksekusi, dan kamu bergantung pada adanya node di jaringan yang mau menjalankannya di harga yang kamu terima.',
					highlight: true
				}
			]
		},
		roles: {
			heading: 'Orang-orang lain di jaringan',
			intro: 'Seseorang menulis service-nya dan mesin seseorang menjalankannya. Kedua peran itu juga terbuka untukmu.',
			items: [
				{
					title: 'Pengelola node',
					body: 'Mereka menyediakan perangkat keras yang menjalankan apa yang kamu minta, dengan imbalan bayaran — tanpa perlu tahu apa yang dilakukan service itu.',
					link: 'Punya perangkat keras nganggur? →'
				},
				{
					title: 'Pengembang service',
					body: 'Mereka menulis service yang bisa dijalankan node kompatibel mana pun, dan menyerahkannya ke jaringan alih-alih menampungnya sendiri.',
					link: 'Untuk pengembang →'
				},
				{
					title: 'Paradigmanya',
					body: 'Node, service, spesifikasi, serta sistem reputasi dan pembayaran yang membuat pihak-pihak yang tak saling percaya tetap bisa bekerja sama.',
					link: 'Baca makalahnya →'
				}
			]
		},
		cta: {
			heading: 'Mulailah dari masalah yang kamu punya.',
			body: 'Celaut Registry adalah registri tanpa server yang sepenuhnya on-chain, di mana masalah itu sendiri yang jadi tokoh utamanya. Cari sebuah tujuan lalu temukan service yang menutupinya, tolok ukur pembanding yang nyata, diskusi, dan peringkat berbasis reputasi.',
			actions: [
				'Jelajahi Celaut Registry',
				'Sewakan PC-mu saja'
			]
		}
	},
	install: {
		meta: {
			title: 'Pasang Nodo — Celaut',
			description: "Instal node Celaut (Nodo) di Linux atau Windows."
		},
		topbarTitle: 'Pasang Nodo',
		heading: 'Jalankan node Celaut',
		subtitle: 'Pasang <strong>Nodo</strong> dan bergabunglah ke jaringan terdesentralisasi — temukan rekan, jalankan dan orkestrasikan service, dan ubah mesinmu jadi komputasi bersama yang tahan sensor.',
		tabs: {
			linux: 'Linux',
			windows: 'Windows',
			mac: 'macOS'
		},
		copy: 'Salin',
		copied: 'Tersalin ✓',
		linux: {
			heading: 'Linux',
			lead: 'Ada tiga cara memasang Nodo di Linux. Bedanya ada pada pengguna yang menjalankan node. Ketiganya memasang service systemd yang sama, <code>nodo.service</code>, yang berjalan saat boot dan dimulai ulang jika gagal.',
			chooseHeading: 'Mana yang sebaiknya kupakai?',
			recommend: '<strong>Ragu? Pakai pengguna service.</strong> Ini pilihan terbaik untuk node yang selalu menyala, dan node tidak berjalan sebagai penggunamu sendiri. Pakai pemasangan tanpa sudo jika kamu ingin node ada di direktori home-mu dan ingin melihat setiap perintah root sebelum dijalankan.',
			recommended: 'Disarankan',
			table: {
				mode: 'Mode',
				sudo: 'Perlu sudo',
				runsAs: 'Node berjalan sebagai',
				path: 'Berkas di',
				reach: 'Node yang dibobol bisa menjangkau',
				restart: 'Restart meng\u00ADhentikan VM',
				bestFor: 'Cocok untuk'
			},
			check: 'Periksa',
			update: 'Perbarui',
			uninstall: 'Copot',
			modes: {
				serviceUser: {
					name: 'Pengguna service',
					sudo: 'Ya, untuk memasang',
					runsAs: 'Pengguna sistem, <code>nodo</code>',
					reach: 'Berkas milik node itu sendiri dan pengaturan jaringan',
					restart: 'Ya',
					bestFor: 'Server atau mesin yang selalu menyala',
					intro: 'Jalankan installer dengan sudo, dan sebutkan pengguna untuk node:',
					notes: [
						'Installer membuat pengguna sistem <code>nodo</code> (home <code>/var/lib/nodo</code>) dan menambahkannya ke grup <code>kvm</code>. Nodo dipasang di <code>/nodo</code>.',
						'Node hanya punya capability <code>CAP_NET_ADMIN</code>. Cloud Hypervisor, QEMU, dan <code>virtiofsd</code> berjalan tanpa capability apa pun.',
						'Installer menambahkanmu ke grup <code>nodo</code>, jadi kamu tetap bisa menyunting <code>/nodo/config.yaml</code>.',
						'<code>nodo update</code> mempertahankan pengguna service. Untuk kembali ke node root, jalankan installer lagi dengan <code>--service-user root</code>. <code>nodo uninstall</code> tidak menghapus pengguna itu.'
					]
				},
				withoutSudo: {
					name: 'Tanpa sudo',
					sudo: 'Hanya beberapa langkah, ditampilkan sebelum dijalankan',
					runsAs: 'Kamu',
					reach: 'Berkasmu dan pengaturan jaringan',
					restart: 'Ya',
					bestFor: 'Kom\u00ADputermu sendiri, atau untuk mencoba Nodo',
					intro: 'Jalankan installer dengan penggunamu sendiri, tanpa sudo:',
					notes: [
						'Nodo dipasang di <code>~/.local/share/nodo</code> dan perintah <code>nodo</code> di <code>~/.local/bin</code>. Semua berkas milikmu. Jika shell-mu tidak menemukan <code>nodo</code>, buka sesi login baru.',
						'Beberapa langkah butuh root: paket yang belum ada, rentang di <code>/etc/subuid</code>, unit systemd, dan, di Ubuntu 23.10 ke atas, profil AppArmor untuk <code>virtiofsd</code>. Installer menampilkan setiap perintah, menyimpannya di <code>install-privileged.sh</code>, dan hanya menjalankannya dengan sudo jika kamu menjawab ya. Agar hanya ditampilkan, ganti <code>bash</code> terakhir pada perintah dengan <code>bash -s -- --no-input</code>.',
						'Di mesin baru, installer bisa berhenti setelah menampilkan paket yang perlu dipasang. Pasang paket-paket itu, lalu jalankan lagi perintah yang sama.',
						'Tanpa sudo, <code>nodo doctor</code> hanya memeriksa node. Agar ia juga bisa memperbaiki service, jalankan <code>sudo ~/.local/bin/nodo doctor</code>.'
					]
				},
				root: {
					name: 'Root',
					sudo: 'Ya, untuk memasang',
					runsAs: '<code>root</code>',
					reach: 'Semua yang ada di mesin',
					restart: 'Tidak',
					bestFor: 'Penyiapan paling sederhana, atau VM yang harus tetap berjalan saat node dimulai ulang',
					intro: 'Jalankan installer dengan sudo. Ia mengerjakan semua langkahnya sendiri:',
					notes: [
						'Node berjalan sebagai root. Nodo dipasang di <code>/nodo</code>.',
						'VM tetap berjalan saat node dimulai ulang, juga selama <code>nodo update</code>.'
					]
				}
			},
			commonHeading: 'Perlu diketahui',
			common: [
				'Dengan pengguna service dan tanpa sudo, VM berjalan di dalam <code>nodo.service</code>. Setiap restart service menghentikan semuanya, termasuk restart oleh <code>nodo update</code> dan <code>nodo daemon restart</code>. Klien VM itu harus menyalakannya lagi.',
				'Satu mesin menjalankan satu node: ketiga mode memasang <code>nodo.service</code> yang sama.',
				'Python, Java, dan <code>yq</code> dipasang di direktori milik node itu sendiri, di ketiga mode.',
				'Nodo menampilkan perintah untuk membuka port gateway-nya di firewall-mu (ufw, firewalld). Nodo tidak mengubah firewall itu sendiri.'
			],
			rootlessNote: 'Apa yang dibutuhkan tiap mode, dan alasannya: {link}.',
			manualNote: 'Untuk pemasangan yang sepenuhnya manual, ikuti {link}.',
			rootlessLink: 'Operasi tanpa root (ROOTLESS.md, dalam bahasa Inggris)',
			manualLink: 'panduan manual'
		},
		windows: {
			heading: 'Windows 11',
			intro: 'Unduh dan jalankan installer resminya:',
			download: 'Unduh Nodo-Setup.exe',
			notes: [
				'Installer otomatis membuat distribusi Linux terisolasi khusus untuk Nodo, sehingga node berjalan terpisah dari sistemmu yang lain.',
				'Tak perlu menyiapkan lingkungan Linux secara manual.'
			]
		},
		mac: {
			heading: 'macOS',
			intro: 'Installer macOS asli <strong>belum tersedia</strong>.',
			notes: [
				'Dukungan untuk macOS sedang direncanakan. Sementara itu, kamu bisa menjalankan node di mesin Linux atau VM Linux.',
				'Ikuti {link} untuk pembaruan.'
			],
			repoLink: 'repositori Nodo'
		}
	},
	paradigm: {
		meta: {
			title: 'Celaut — Makalah Formal',
			description: 'Celaut: arsitektur peer-to-peer untuk perancangan dan distribusi perangkat lunak — makalah formalnya.'
		},
		topbarTitle: 'Makalah Formal',
		toc: 'Indeks',
		tocNav: 'Daftar isi',
		systemBehaviorHeading: 'Perilaku sistem',
		executionHeading: 'Eksekusi sebuah service',
		balancerHeading: 'Penyeimbangan beban service'
	},
	/* /blog — chrome only; the posts themselves are markdown in $lib/blog. */
	blog: {
		meta: {
			title: 'Celaut — Blog',
			description: 'Esai tentang tempat komputasi terdesentralisasi dalam ekonomi AI.'
		},
		topbarTitle: 'Blog',
		read: 'Baca tulisan →',
		back: '← Semua tulisan'
	},

	viz: {
		home: {
			generation: 'generasi {n}',
			lifeRule: '2 atau 3 tetangga: hidup · tepat 3: lahir',
			oneProtocol: 'satu protokol yang harus dijalankan semua',
			networkSplits: 'ubah aturannya dan jaringan terbelah',
			whereOverlap: 'mereka bicara di mana pun mereka beririsan',
			noVote: 'tanpa voting · tanpa migrasi · tanpa fork',
			blackBox: 'kotak hitam',
			input: 'masukan',
			output: 'keluaran',
			box: 'BOX',
			environment: 'lingkungan',
			api: 'API',
			interface: 'antarmuka',
			nets: [
				'bitcoin-mainnet',
				'ipfs',
				'nostr',
				'google.com',
				'family-photos.lan',
				'api.weather.gov',
				'pg-cluster-a'
			],
			netsCompact: [
				'bitcoin',
				'ipfs',
				'google.com',
				'family-photos',
				'nostr',
				'weather-api'
			],
			zoom: {
				source: 'celaut.proto · message Service',
				box: {
					title: 'BOX · Container',
					rows: [
						'architecture — CPU dan lingkungan yang dibutuhkan',
						'filesystem — setiap berkas disertakan, bukan nama image',
						'init — entrypoint dan cara ia dimulai',
						'config_declaration — berkas mana yang merupakan konfigurasi',
						'resources — at_init dan at_most',
						'environment_variables — dideklarasikan beserta formatnya'
					]
				},
				api: {
					title: 'API · Antarmuka',
					rows: [
						'slot — sebuah port beserta transport yang dipakainya',
						'protocol_stack — protokol pada slot itu',
						'mu_per_call — harga tiap metode',
						'payment_contracts — ledger yang diterimanya',
						'biaya tetap untuk memulai, lalu biaya menurut pemakaian'
					]
				},
				net: {
					title: 'NET · Network',
					rows: [
						'satu entri untuk tiap domain komunikasi yang bisa dijangkau',
						'tags / prose / formal — bagaimana domain itu dinamai',
						'protocol_stack — apa yang harus dipakai rekan-rekan itu',
						'environment_variable — rekan mana yang dihitung miliknya',
						'tidak mendeklarasikan apa pun di sini berarti tanpa akses keluar'
					]
				}
			},
			net: 'NET',
			netDeclared: 'NET · dideklarasikan di spesifikasi',
			nowhereElse: 'dan tak ke mana pun lagi',
			itsNodeItsParent: 'node-nya · induknya',
			aService: 'sebuah service',
			children: 'anak-anak',
			whatTheySpend: 'apa yang mereka belanjakan, bukan di mana mereka',
			developersShort: 'pengembang · apa yang dibutuhkan',
			developersLong: 'pengembang · apa yang dibutuhkan, apa yang dibelanjakan',
			operatorsShort: 'operator · di mana ia berjalan',
			operatorsLong: 'operator · di mana ia berjalan, berapa biayanya',
			thisNode: 'node ini',
			aPeer: 'sebuah rekan',
			cost: 'biaya {value}',
			oneInput: 'satu masukan',
			when: [
				'sekarang',
				'setahun lagi',
				'di perangkat keras lain'
			],
			identicalEveryTime: 'identik, setiap kali',
			reputationLedger: 'reputasi · catatan di ledger',
			sourcesYouTrust: 'sumber yang kamu percayai',
			principles: {
				consequences: [
					'→ tak ada protokol untuk disepakati',
					'→ satu kontainer, antarmuka, cakupan',
					'→ reputasi yang tetap bermakna'
				],
				derivedFrom: 'sisanya diturunkan dari sini'
			},
			firstWhatSources: 'pertama: apa kata sumberku tentangnya?',
			rightShort: '2 vCPU · 30 mnt',
			rightLong: 'hak atas 2 vCPU · 30 mnt',
			paymentRights: 'pembayaran ⇄ hak sumber daya',
			outcomeRecorded: 'hasilnya masuk ke catatannya',
			nextStranger: 'dan itulah yang dibaca orang asing berikutnya',
			requester: 'pemohon',
			node: 'node'
		},
		developers: {
			box: 'BOX',
			api: 'API',
			net: 'NET',
			service: 'service',
			anyCompatibleNode: 'node kompatibel mana pun',
			optionalRegistry: 'registri reputasi opsional',
			yourService: 'service-mu',
			itsNode: 'node-nya',
			neverFindOut: 'kamu tak pernah tahu di mana'
		},
		users: {
			you: 'kamu',
			noAccount: 'tanpa akun',
			eachPeerItsUnit: 'tiap rekan memberi harga dalam apa yang ia terima',
			whatYouAsked: 'yang kamu minta',
			whatNodeRuns: 'yang dijalankan node',
			identicalItRuns: 'identik — ia berjalan',
			microvm: 'microVM',
			destroyed: 'dihancurkan',
			theDeveloper: 'pengembangnya',
			theHostMachine: 'mesin host',
			computeUsed: 'komputasi yang benar-benar kamu pakai',
			whatYouPay: 'yang kamu bayar',
			chargingStops: 'pekerjaan selesai — penagihan berhenti',
			subscription: 'langganan, menagih tanpa peduli'
		},
		depin: {
			electricityCost: 'biaya listrikmu',
			priceYouSet: 'harga yang kamu tetapkan',
			availableWindow: 'tersedia 22.00 – 07.00',
			marginCovered: 'margin tertutup'
		}
	}
};
