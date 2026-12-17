import foto1 from '../assets/images/foto-1.jpeg';
import foto2 from '../assets/images/foto-2.jpeg';
import foto3 from '../assets/images/foto-3.jpeg';
import foto4 from '../assets/images/foto-4.jpeg';
import foto5 from '../assets/images/foto-5.jpeg';
import foto6 from '../assets/images/foto-6.jpeg';
import cover1 from '../assets/thumbnail/thumbnail-1.jpg';
import cover2 from '../assets/thumbnail/thumbnail-2.jpg';
import cover3 from '../assets/thumbnail/thumbnail-3.jpg';
import cover4 from '../assets/thumbnail/thumbnail-4.jpg';
import cover5 from '../assets/thumbnail/thumbnail-5.png';

export const projects = [
	// Foto
	{
		title: 'Di Balik Layar',
		type: 'photo',
		category: 'Behind the Scenes',
		year: '2024',
		description: 'Kamera di gimbal bersiap merekam narasumber, diambil dari sudut pandang kru.',
		cover: foto1,
		alt: 'Kamera mirrorless di atas gimbal merekam narasumber di meja rapat berlatar lambang Garuda.',
	},
	{
		title: 'Malam Akrab Taruna Akpol',
		type: 'photo',
		category: 'Event',
		year: '2024',
		description:
			'Kru liputan berpose dengan kamera di depan backdrop Malam Akrab Taruna Akpol, Korps Borneo.',
		cover: foto2,
		alt: 'Kru liputan membawa kamera berpose di depan backdrop Malam Akrab Taruna Akpol Korps Borneo Subkor Kalbar.',
	},
	{
		title: 'Saat Rekaman Berjalan',
		type: 'photo',
		category: 'Behind the Scenes',
		year: '2024',
		description:
			'Pantauan layar kamera saat merekam rapat; frame dan eksposur dijaga tetap konsisten.',
		cover: foto3,
		alt: 'Layar kamera merekam rapat dengan setelan 1/100, f/4, dan ISO 2000.',
	},
	{
		title: 'Pemotongan Tumpeng',
		type: 'photo',
		category: 'Event',
		year: '2024',
		description:
			'Dokumentasi syukuran: pemotongan tumpeng disaksikan perwira Polri dan tamu undangan.',
		cover: foto4,
		alt: 'Seorang pria memotong tumpeng di atas meja kayu sementara perwira Polri bertepuk tangan.',
	},
	{
		title: 'Candid',
		type: 'photo',
		category: 'Portrait',
		year: '2024',
		description: 'Momen spontan tanpa pose, diambil saat subjek tidak menyadari kamera.',
		cover: foto5,
		alt: 'Pria berkacamata duduk dengan tangan terlipat di depan dinding berlambang HUKUM.',
	},
	{
		title: 'Persiapan Take',
		type: 'photo',
		category: 'Behind the Scenes',
		year: '2024',
		description:
			'Detail kamera dan gimbal di meja rapat, disiapkan sebelum perekaman wawancara dimulai.',
		cover: foto6,
		alt: 'Close-up kamera mirrorless di atas gimbal dengan layar monitor menyala di ruang rapat.',
	},

	// Video

	{
		title: 'Pekan Seni Smanta Ke-58 SMA Negeri 3 Pontianak - SekolahPro',
		type: 'video',
		category: 'Videografi',
		year: '2024',
		description: 'Liputan singkat Pekan Seni Smanta ke-58 di SMAN 3 Pontianak bersama SekolahPro.',
		cover: cover1,
		alt: 'Siswa SMAN 3 Pontianak berbaju adat memainkan angklung di panggung Pekan Seni Smanta ke-58',
		videoUrl: 'https://youtu.be/wLervlKIu2E?si=Q0yc6nsMEasTpOyX',
	},
	{
		title: 'Zigaz - Sahabat Jadi Cinta (Remake) (Unofficial Music Video)',
		type: 'video',
		category: 'Videografi',
		year: '2024',
		description:
			'Produksi dan penyuntingan unofficial music video dengan alur cerita visual yang selaras dengan nuansa lagu.',
		cover: cover2,
		alt: 'Perempuan berbaju biru tersenyum sambil memegang ponsel, dengan tulisan Sahabat Jadi Cinta',
		videoUrl: 'https://youtu.be/Nvn4kJaPQFs?si=8uJaeI0VmTLV-Joc',
	},
	{
		title: 'Mengelola Alam dan Ilmu: Pondok Pesantren Darul Fikri dan Destinasi Wisata Sawah',
		type: 'video',
		category: 'Podcast',
		year: '2024',
		description: 'Penyuntingan episode podcast: potong, rapikan audio, dan tambah teks.',
		cover: cover3,
		alt: 'Tiga narasumber podcast berbincang dalam komposisi terpisah, dengan judul Mengelola Alam dan Ilmu',
		videoUrl: 'https://youtu.be/SA2nR2sQJ-0?si=Yqd9lkGUBQJvSJGR',
	},
	{
		title: 'Pulau Pelapis',
		type: 'video',
		category: 'Videografi',
		year: '2026',
		description: 'Kecamatan Kepulauan Karimata, kabupaten Kayong Utara, Kalimantan Barat.',
		cover: cover4,
		alt: 'Pantai Pulau Pelapis dengan air biru kehijauan, perahu di lepas pantai, dan pohon kelapa di tepi',
		videoUrl: 'https://drive.google.com/file/d/1Icx9ntaOXIRK1zSObh_03rxHA_wZy0KD/view',
	},
	{
		title:
			'Lomba Debat Mahasiswa Fakultas Hukum Dalam Rangka Hari Bhayangkara ke-78 Zona Barat, Zona Tengah, dan Zona Timur',
		type: 'video',
		category: 'Editing',
		year: '2024',
		description: 'Penyuntingan video liputan Lomba Debat Hukum Mahasiswa Hari Bhayangkara ke-78.',
		cover: cover5,
		alt: 'Latar gelap berbintik api dengan judul Lomba Debat Mahasiswa Fakultas Hukum Hari Bhayangkara ke-78',
		videoUrl: 'https://drive.google.com/file/d/1M_f3wG7GHns5diEoNpMXvZlsLaXV2dkP/view?usp=sharing',
	},
];
