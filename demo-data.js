/*
  TRUELOVE DEMO DATA
  ==================
  Admin cukup mengubah data di file ini + mengganti foto/music di assets/customer/.
  Semua demo collection mengambil isi dari sini.
*/
window.TRUELOVE_DEMO = {
  sender: "A",
  recipient: "Naya",
  nickname: "Sayang",
  relationshipDate: "2024-02-14",
  music: "../assets/customer/music-demo.wav",
  photos: [
    "../assets/customer/photo-01.svg",
    "../assets/customer/photo-02.svg",
    "../assets/customer/photo-03.svg",
    "../assets/customer/photo-04.svg",
    "../assets/customer/photo-05.svg",
    "../assets/customer/photo-06.svg",
    "../assets/customer/photo-07.svg",
    "../assets/customer/photo-08.svg",
    "../assets/customer/photo-09.svg",
    "../assets/customer/photo-10.svg",
    "../assets/customer/photo-11.svg",
    "../assets/customer/photo-12.svg"
  ],
  letter: {
    title: "Dear Naya,",
    body: "Aku bikin sesuatu kecil ini karena kadang hal yang paling berarti justru sulit dijelaskan lewat chat biasa. Terima kasih sudah jadi tempat pulang, partner cerita, dan alasan banyak hari biasa terasa jauh lebih spesial.",
    closing: "Kalau aku harus memilih lagi dari awal, aku tetap akan memilih kamu."
  },
  reasons: [
    "Cara kamu bikin suasana paling biasa jadi menyenangkan.",
    "Kamu selalu punya cara unik bikin aku merasa didengar.",
    "Tawamu yang kadang random tapi justru jadi favoritku.",
    "Kamu tetap ada bahkan di hari yang tidak sempurna.",
    "Kamu bikin kata ‘pulang’ terasa seperti seseorang.",
    "Dan karena kamu adalah kamu — itu sudah cukup."
  ],
  openWhen: [
    {title:"Open when you miss me", text:"Ingat: jarak cuma ukuran. Kita tetap punya cerita yang sama."},
    {title:"Open when you're sad", text:"Nggak harus kuat terus. Hari buruk tetap boleh ada, aku juga tetap ada."},
    {title:"Open when you need a smile", text:"Bayangkan aku bilang: jangan manyun, nanti lucunya kebangetan."}
  ],
  secret: {question:"Tanggal jadian kita? (DDMM)", answer:"1402", text:"Secret unlocked: satu dari banyak hal yang paling aku syukuri adalah kita masih memilih satu sama lain sampai hari ini."},
  timeline: [
    {date:"12 Jan 2024", title:"The First Chat", text:"Awalnya cuma obrolan biasa. Ternyata jadi awal dari sesuatu yang tidak biasa.", photo:0},
    {date:"28 Jan 2024", title:"First Date", text:"Sedikit awkward, banyak ketawa, dan diam-diam aku berharap ada pertemuan kedua.", photo:1},
    {date:"14 Feb 2024", title:"We Became Us", text:"Tanggal kecil yang akhirnya punya arti besar buat kita.", photo:2},
    {date:"02 Jun 2024", title:"Our Favorite Day", text:"Hari ketika waktu rasanya terlalu cepat karena kita terlalu menikmati semuanya.", photo:3},
    {date:"31 Dec 2024", title:"One Year, So Many Stories", text:"Bukan hubungan yang sempurna. Tapi hubungan yang terus kita pilih.", photo:4},
    {date:"Today", title:"Still Choosing You", text:"Dan kalau kamu bertanya apa chapter selanjutnya: semoga masih ada kita di dalamnya.", photo:5}
  ],
  wrapped: {
    days: 527,
    dates: 72,
    sillyFights: 14,
    photos: 1246,
    nickname: "Sayang",
    topPhrase: "Udah makan belum?",
    loveLanguage: "Quality Time",
    award: "Best Person to Annoy Forever",
    favoriteMoment: "Late-night drive with nowhere to go",
    final: "My #1 person, every single time."
  },
  quest: {
    missions: [
      {type:"choice", title:"Mission 01 · Our Date", question:"Kapan kita resmi jadi 'kita'?", options:["12 Jan","14 Feb","28 Mar"], answer:1},
      {type:"photo", title:"Mission 02 · Memory Check", question:"Pilih foto yang menurutku paling menggambarkan 'us'.", photos:[1,4,6], answer:1},
      {type:"code", title:"Mission 03 · Secret Code", question:"Masukkan 4 digit tanggal jadian kita.", answer:"1402"},
      {type:"heart", title:"Mission 04 · Find My Heart", question:"Cari hati kecil yang sembunyi di layar."}
    ],
    reward:"Quest complete. Hadiah sebenarnya bukan di dalam box ini — tapi fakta bahwa dari semua orang, aku bisa punya cerita ini sama kamu."
  },
  museum: {
    rooms:[
      {name:"Lobby", subtitle:"Welcome to Our Little Museum", text:"Sebuah museum kecil untuk cerita yang tidak ingin aku lupa.", photos:[0,1]},
      {name:"Room 01", subtitle:"The Beginning", text:"Bagian ketika kita belum tahu seberapa penting satu sama lain nantinya.", photos:[2,3,4]},
      {name:"Room 02", subtitle:"Ordinary Magic", text:"Momen kecil: makan, jalan, chat random — yang justru paling aku rindukan.", photos:[5,6,7]},
      {name:"Room 03", subtitle:"Things I Keep", text:"Hal-hal yang ingin kusimpan lebih lama dari sekadar di galeri HP.", photos:[8,9,10]},
      {name:"Final Room", subtitle:"The Future", text:"Museum ini belum selesai. Masih ada ruang kosong untuk cerita kita berikutnya.", photos:[11,0]}
    ]
  }
};
