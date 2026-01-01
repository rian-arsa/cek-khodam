
export interface KhodamResult {
  nama: string;
  khodam: string;
  sifat: string;
  catatan?: string;
}

const KHODAM_LIST = [
  // Hantu Lokal Kearney
  "Pocong Lari Marathon", "Kuntilanak Merah Delima", "Genderuwo Insecure", "Tuyul Pencuri Token Listrik",
  "Nyi Blorong Kesasar", "Mak Lampir Glowing", "Suster Ngesot Salto", "Wewe Gombel Fashionista",
  "Banaspati Demam Tinggi", "Jenglot Vegetarian", "Ratu Kidul (Kidul Terminal)", "Buto Ijo Diet Keto",
  "Leak Bali Kesurupan TikTok", "Si Manis Jembatan Ancol (Lagi Cuti)", "Hantu Jeruk Purut (Udah Jadi Jus)",
  "Kolor Ijo Kesempitan", "Setan Kredit Panci", "Jin Iprit", "Jurig Jarian", "Kalong Wewe",
  "Sundel Bolong Tambal Ban", "Hantu Poni Lempar", "Setan Alas Kaki", "Siluman Ular Piton",
  "Genderuwo Vokalis Death Metal", "Kuntilanak Suka Dasteran", "Pocong Mumet Mikirin Cicilan",
  "Tuyul Part Time OC", "Begu Ganjang", "Palasik Pemakan Seblak", "Kuyang Suka Cilok",
  "Hantu Ambulans Gabut", "Pocong Suka Lompat Tali", "Kuntilanak Suka Karaoke", "Genderuwo Suka Gym",

  // Khodam Benda & Fenomena Indo (Daily Life)
  "Kukus Magic Com", "Tutup Tupperware Hilang", "Galon Aqua Kosong", "Gas Elpiji 3kg",
  "Sapu Lidi Terbang", "Gayung Love", "Sendal Jepit Putus", "Karet Gelang Nasi Bungkus",
  "Tusuk Sate Madura", "Gerobak Ketoprak", "Kaleng Khong Guan Isi Rengginang", "Botol Kecap Bango",
  "Kecoa Terbang Mode Pesawat", "Cicak Jatuh Terjepit", "Nyamuk Bawa Pentungan", "Semut Merah Tawuran",
  "Kipas Angin Bunyi Tek-Tek", "Remot TV Ilang Tutupnya", "Cas-an HP Kendor", "Headset Sebelah Mati",
  "Token Listrik Bunyi Tit-Tit", "Kabel Ruwet", "Gembok Pagar Karatan", "Sanyo Mampet",
  "Kompor Meleduk", "Piring Hadiah Deterjen", "Gelas Belimbing", "Termos Air Panas Jadul",

  // Khodam Makanan & Jajanan
  "Kerupuk Alot", "Gorengan Sisa Kemarin", "Seblak Level Pedas Mampus", "Martabak Manis (Kacang Doang)",
  "Es Teh Manis Plastikan", "Cilok Bumbu Kacang", "Batagor Ikan Sapu-sapu", "Mie Ayam Mangkok Jago",
  "Nasi Goreng Tek-Tek", "Sate Taichan Hambar", "Pecel Lele Sambal Terasi", "Tahu Bulat Digoreng Dadakan",
  "Cireng Isi Angin", "Lontong Sayur Basi", "Kerak Telor Gosong", "Dodol Garut Lengket",
  "Kue Cubit Setengah Matang", "Roti Buaya Darat", "Jengkol Balado", "Pete Bakar",

  // Khodam Hewan & Figure Lokal
  "Kucing Oren Preman Pasar", "Ayam Jago Berkokok Siang Bolong", "Kambing Guling", "Lele Jumbo",
  "Bekantan Hidung Pesawat", "Komodo Dragon Sakit Gigi", "Macan Cisewu (Legend)", "Badak Bercula Satu Setengah",
  "Tukang Parkir Gaib (Tiba-tiba Ada)", "Tukang Bakso Bawa Walkie Talkie", "Ibu-ibu Sein Kanan Belok Kiri",
  "Kang Paket COD", "Ojol Salah Titik", "Dukun Beranak", "Pawang Hujan Lupa Mantra",
  "Pak RT Galak", "Kang Sayur Langganan", "Tukang Sol Sepatu Keliling", "Badut Lampu Merah",
  "Supir Angkot Balap", "Kenyektur Bis Kota", "Satpam Komplek Ngantuk", "Hansip Ronda",

  // Khodam Transportasi & Jalanan
  "Knalpot Brong", "Polisi Tidur Ketinggian", "Jalan Berlubang Abadi", "Lampu Merah Lama Banget",
  "Angkot Ngetem", "Motor Matic Emak-emak", "Truk Gandeng Oleng", "Bajaj Gaspol",
  "Becak Ngebut", "Helm Batok", "Spion Getar", "Jok Motor Panas",
  "Bus Telolet", "Kereta Kelinci", "Odong-odong Mogok", "Ban Bocor Alus",

  // Khodam Absurd & Random
  "Jin Botol Kecap", "Siluman Knalpot Brong", "Hantu Penunggu Kamar Mandi", "Dedemit Suka Dangdut",
  "Kuntilanak Rambut Bonding", "Pocong Pakai Hoodie", "Genderuwo Pake Pomade", "Tuyul Pake Kacamata Hitam",
  "Jin Iprit Suka K-Pop", "Hantu Jeruk Purut Minum Boba", "Si Manis Jembatan Ancol Main Tinder", "Mak Lampir Jualan Online",
  "Tuyul Suka Main Free Fire", "Pocong Jadi Selebgram", "Kuntilanak Live TikTok", "Genderuwo Main Saham",
  "Jenglot Kolektor Batu Akik", "Babi Ngepet Lupa Password", "Nyi Roro Kidul OTW Pantai Ancol", "Mak Lampir Endorse Skincare",
  "Kuyang Suka Seblak Ceker", "Pocong Lupa Ikat Tali", "Wewe Gombel Suka Zumba", "Banaspati Masuk Angin",
  "Siluman Kabel Data", "Hantu Sinyal Lemot", "Jin Kuota Habis", "Setan Lupa Password"
];

const SIFAT_LIST = [
  "Suka menolong tapi pamrih.",
  "Rajin menabung tapi sering khilaf.",
  "Setia kawan kalau ada maunya.",
  "Penyabar tapi kalau marah meledak.",
  "Hatinya lembut selembut sutra kw.",
  "Suka tantangan tapi takut kecoa.",
  "Cerdas tapi sering ceroboh.",
  "Romantis tapi dompet tipis.",
  "Humoris tapi garing.",
  "Berwibawa tapi sering salah tingkah.",
  "Suka kebersihan tapi kamar berantakan.",
  "Jago masak (air).",
  "Suaranya merdu (kalau diam).",
  "Jago gombal (gombal mukiyo).",
  "Suka traveling (lewat Google Maps).",
  "Atletis (jari jempolnya kuat scroll TikTok).",
  "Dermawan (kasih like doang).",
  "Bijaksana (kalau lagi kenyang).",
  "Pekerja keras (kalau kepepet).",
  "Suka menolong nenek menyeberang (di game).",

  // New Sifat
  "Suka stalking mantan pake akun fake.",
  "Hatinya sekuat baja (baja ringan).",
  "Kalau ketawa suaranya kayak knalpot racing.",
  "Muka garang hati Hello Kitty.",
  "Sering lupa naruh kacamata (padahal dipakai).",
  "Jago ngeles kayak bajaj.",
  "Suka ngaku-ngaku temannya artis.",
  "Kalau makan nasi padang lauknya cuma kuah.",
  "Suka pinjam korek tapi gak pernah balikin.",
  "Suka bilang 'OTW' padahal baru bangun tidur.",
  "Pura-pura budeg kalau ditagih utang.",
  "Suka nyanyi di kamar mandi (suara fals).",
  "Jago kandang (berani di sosmed doang).",
  "Suka makan mie instan mentah.",
  "Sering salah kirim stiker WA.",
  "Suka ngomong sendiri di depan cermin.",
  "Hobinya rebahan, cita-citanya sukses.",
  "Suka lupa nama orang padahal baru kenalan.",
  "Kalau tidur ngoroknya kayak mesin diesel.",
  "Suka curhat sama kucing."
];

const CATATAN_LIST = [
  "Jangan lupa mandi kembang 7 rupa.",
  "Hindari makan jengkol tengah malam.",
  "Sering-sering sedekah biar enteng jodoh.",
  "Hati-hati dompet sering kosong.",
  "Kurangi rebahan, perbanyak olahraga.",
  "Jangan suka begadang, nanti cepat tua.",
  "Perbanyak senyum, ibadah paling murah.",
  "Jangan lupa bayar utang (kalau ada).",
  "Cintailah produk-produk dalam negeri.",
  "Jaga kesehatan mental, jangan baperan.",

  // New Catatan
  "Mandi woy, bau naga.",
  "Jangan lupa bayar kasbon di warung.",
  "Kurangi ghibah, perbanyak ibadah.",
  "Jodoh itu di tangan Tuhan, tapi kalau gak dicari ya keambil orang.",
  "Sabar, orang sabar pantatnya lebar (eh, disayang Tuhan).",
  "Sudah saatnya ganti celana dalam yang bolong.",
  "Jangan keseringan main slot (zeus).",
  "Ingat, cicilan panci belum lunas.",
  "Berhentilah berharap pada dia yang tidak pasti.",
  "Cucian menumpuk, jangan pura-pura lupa.",
  "Sering-seringlah traktir teman (biar rejeki lancar).",
  "Hati-hati, ada yang naksir kamu (tapi boong).",
  "Jangan lupa gosok gigi sebelum tidur.",
  "Kurangi makan micin, nanti tambah lemot.",
  "Segera tobat sebelum terlambat.",
  "Jangan sering-sering kode di story, dia gak peka.",
  "Pura-pura bahagia itu capek, istirahatlah.",
  "Jangan lupa makan, nanti sakit lambung.",
  "Kurangi ekspektasi, biar gak sakit hati.",
  "Semangat! Masalah hidupmu masih banyak."
];

export function checkKhodam(name: string): KhodamResult {
  if (!name || name.trim() === "") {
    return {
      nama: name,
      khodam: "Kosong",
      sifat: "Tidak diketahui",
      catatan: "Masukkan nama dulu dong!"
    }
  }

  const cleanName = name.trim().toLowerCase();

  // Calculate a simple deterministic hash based on character codes
  let totalAscii = 0;
  for (let i = 0; i < cleanName.length; i++) {
    totalAscii += cleanName.charCodeAt(i);
  }

  // Use the hash to pick from arrays using modulo
  const khodamIndex = totalAscii % KHODAM_LIST.length;
  const sifatIndex = (totalAscii + cleanName.length) % SIFAT_LIST.length;
  // Use a slightly different combination for variation
  const catatanIndex = (totalAscii * 2 + 7) % CATATAN_LIST.length;

  return {
    nama: name,
    khodam: KHODAM_LIST[khodamIndex],
    sifat: SIFAT_LIST[sifatIndex],
    catatan: CATATAN_LIST[catatanIndex]
  };
}
