/* =========================================
   1. DATABASE KARTU & KONTEN (GACHA SYSTEM)
   ========================================= */
const tarotDatabase = {
    "sun": {
        // Ganti path gambar ini dengan lokasi file gambarmu nanti (misal: 'assets/sun.jpg')
        image: "image/1.jpg", 
        title: "The Sun",
        variations: [
            // {
            //     rarity: "Radiant Energy",
            //     quote: "Cahaya matahari tidak pernah pilih kasih. Hari ini, biarkan dirimu bersinar tanpa peduli validasi orang lain.",
            //     quest: "Bagikan satu hal positif yang terjadi hari ini ke teman terdekatmu.",
            //     music: "https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9Lp" // Contoh link
            // },
            // {
            //     rarity: "Morning Vibe",
            //     quote: "Rezeki hari ini secerah mood kamu. Jangan cemberut, nanti semesta bingung mau kasih jalan.",
            //     quest: "Traktir teman kerjamu kopi atau camilan siang ini.",
            //     music: "https://open.spotify.com/track/60nZcImGkarXZhL1kOWEGZ"
            // },
            // {
            //     rarity: "Rare Luck ✨",
            //     quote: "Semesta sedang berkonspirasi untuk mengabulkan satu keinginan kecilmu hari ini. Manfaatkan momentum ini.",
            //     quest: "Tulis satu impian besar di notes HP, jadikan wallpaper selama 24 jam.",
            //     music: "https://open.spotify.com/track/0bYg9bo50gSbPAEaRRoI5s"
            // }
            
            {
                rarity: "Realita Pagi",
                quote: "Cahaya Matahari melambangkan energi baru buat memulai hari dengan semangat.",
                quest: "Semangat pala lu. Alarm bunyi aja rasanya pengen langsung nulis surat resign dari kehidupan. Info loker rebahan digaji dong.",
                music: "https://open.spotify.com/playlist/3yBqNwwNLSGwzd7mMEvo26?si=D5DrYGNLT0qS810iauvciA"
            },
            {
                rarity: "Plot Twist",
                quote: "Kartu The Sun nunjukin kalau badai udah lewat dan masa tenang udah datang.",
                quest: "Badai kemarin sih kelar, tapi plot twist-nya badai tagihan Paylater bulan ini baru aja mendarat. Nangis banget wir.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Sadar Wir",
                quote: "Sinar The Sun ngebongkar semua kebohongan dan rahasia yang tersembunyi di kegelapan.",
                quest: "Termasuk ngebongkar fakta kalau lo itu cuma backup plan dia doang pas lagi bosen. Sadar njir, kurang-kurangin delulu.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "NPC Vibe",
                quote: "Matahari itu pusat tata surya, semuanya berputar mengelilinginya.",
                quest: "Tapi inget, lo bukan matahari. Dunia ga berpusat di lo. Jadi ga usah overthinking mikirin omongan orang, mereka juga sibuk mikirin cicilannya sendiri.",
                music: "https://open.spotify.com/playlist/3yBqNwwNLSGwzd7mMEvo26?si=D5DrYGNLT0qS810iauvciA"
            },
            {
                rarity: "Move On Jal",
                quote: "Kehangatan The Sun nyembuhin luka lama dan ngasih harapan baru.",
                quest: "Harapan baru apaan kalau kerjanya tiap malam masih aja dengerin lagu galau sambil stalking akunnya dia. Move on anjir.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Dompet Nangis",
                quote: "Kartu ini melambangkan kebebasan inner child yang pengen main tanpa beban pikiran.",
                quest: "Inner child gue tantrum minta healing ke Bali, tapi dompet gue nangis minta diisi. Ujung-ujungnya cuma jajan seblak sambil scroll FYP.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Info Dana Gaib",
                quote: "Cahaya terang dari Matahari bikin jalan lo ke depan makin jelas.",
                quest: "Jalan ke depan sih jelas, masalahnya dompetnya yang gelap gulita. Mana masih pertengahan bulan lagi. Info dana gaib.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Aamiin Paling Kenceng",
                quote: "The Sun menandakan kesuksesan yang bakal segera datang buat lo.",
                quest: "Aamiin paling kenceng. Walaupun sekarang wujud kesuksesannya masih ga kelihatan dan kesehariannya cuma ngopi.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Kocak Gaming",
                quote: "Matahari selalu terbit tiap pagi buat ngasih lo kesempatan kedua.",
                quest: "Mataharinya sih rajin terbit, tapi lo-nya malah rajin menunda kerjaan. Terus nanya 'kenapa ya hidup gue gini-gini aja?' Yeee kocak.",
                music: "https://open.spotify.com/playlist/3yBqNwwNLSGwzd7mMEvo26?si=D5DrYGNLT0qS810iauvciA"
            },
            {
                rarity: "Social Battery -99%",
                quote: "Kalau lo dapet The Sun, ini saatnya buat lo tampil dan jadi pusat perhatian.",
                quest: "Tampil apanya, disuruh ngomong depan orang aja keringet dingin, social battery langsung minus. Mending jadi NPC aja deh yang penting gajian lancar.",
                music: "https://open.spotify.com/playlist/3yBqNwwNLSGwzd7mMEvo26?si=D5DrYGNLT0qS810iauvciA"
            },
            {
                rarity: "Valid No Kecot",
                quote: "Terik Matahari bakal ngeringin sisa-sisa air hujan semalam.",
                quest: "Valid. Daripada lo nangisin hal yang udah lewat, mending lo mandi, cari duit, terus checkout barang diskonan. Nangis ga bikin lo kaya.",
                music: "https://open.spotify.com/playlist/3yBqNwwNLSGwzd7mMEvo26?si=D5DrYGNLT0qS810iauvciA"
            },
            {
                rarity: "Capek Banget Anjir",
                quote: "Energi The Sun itu menular. Lo bisa jadi sumber semangat buat orang lain.",
                quest: "Boro-boro nyemangatin orang, nyemangatin diri sendiri buat bangun dari kasur aja butuh effort ekstra. Capek banget anjir jadi orang dewasa.",
                music: "https://open.spotify.com/playlist/3yBqNwwNLSGwzd7mMEvo26?si=D5DrYGNLT0qS810iauvciA"
            },
            {
                rarity: "UMR Vibe",
                quote: "Berjemur di bawah The Sun ngasih lo asupan vitamin D biar kuat.",
                quest: "Kuat ngadepin kelakuan bos yang red flag atau client yang minta revisi jam 11 malem? Kuat-kuatin aja deh demi UMR.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Mental Baja",
                quote: "Matahari nggak pernah milih-milih siapa yang mau dia sinari.",
                quest: "Bener. Kesialan juga nggak milih-milih siapa yang mau dia samperin hari ini. Jadi mending lo siap-siap aja mentalnya dari sekarang.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Horor Abis",
                quote: "Kehadiran Matahari bikin semua ilusi ketakutan malam hari hilang.",
                quest: "Ketakutan malam hari emang ilang, gantian ketakutan siang hari: takut di-chat 'bisa meeting sekarang?' sama bos. Horor abis.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Budak Korporat",
                quote: "The Sun itu simbol kemakmuran dan panen hasil kerja keras lo.",
                quest: "Kerja keras bagai kuda, tapi hasilnya numpang lewat doang buat bayar kosan sama hutang. Definisi kerja cuma buat bayar gaya hidup.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Overthinking",
                quote: "Dari bumi, matahari kelihatan kecil, padahal aslinya dia penguasa tata surya.",
                quest: "Sama kayak masalah overthinking lo malem-malem. Kelihatan gede banget di otak, padahal aslinya kelar kalau langsung diomongin.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Kaum Rebahan",
                quote: "Pancaran The Sun bikin lo lebih percaya diri mengejar mimpi.",
                quest: "Mimpi doang setinggi langit, tapi disuruh bangun pagi aja susahnya minta ampun. Mimpinya ntar dulu deh, ngantuk banget gue.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Procrastinator",
                quote: "Matahari terbit menandakan waktu produktif dimulai. Jangan sia-siakan harimu.",
                quest: "Siap laksanakan! Tapi bentar, scroll TikTok lima menit lagi. (Terus sadar-sadar tiba-tiba udah jam 2 siang).",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Circle Toxic",
                quote: "Kehangatan The Sun nunjukin kalau orang-orang di sekitar lo itu tulus.",
                quest: "Tulus dari mananya? Temen lo dateng pas ada perlunya doang, pas lo lagi susah pada ngilang semua kayak ghosting-an.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Impian Banget",
                quote: "Energi positif dari The Sun nggak akan pernah habis, selalu terbarukan.",
                quest: "Seandainya saldo ATM gue juga pake energi terbarukan kayak Matahari. Tiap dipake checkout otomatis keisi lagi. Impian banget njir.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Semua Pakai Duit",
                quote: "The Sun mengingatkan bahwa hal paling indah di dunia ini itu gratis.",
                quest: "Kata siapa gratis? Buat healing ngelihatin matahari terbenam yang bagus aja lo butuh ongkos, bensin, sama biaya ngopi aesthetic. Semua pakai duit wir.",
                music: "https://open.spotify.com/playlist/1aJXh7Y3vzdyMcbUaLoF89?si=xWWouK_nTvyZzV8YqLHsQg"
            },
            {
                rarity: "Otak Buntu",
                quote: "Cahaya Matahari bakal nuntun lo keluar dari jalan yang buntu.",
                quest: "Lo lagi stuck bukan karena butuh petunjuk semesta, tapi butuh istirahat. Tutup laptopnya, tidur aja dulu sana. Otak kalau capek emang suka buntu.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Bohong Dikit",
                quote: "The Sun muncul buat bilang ke lo: 'Lo udah ngelakuin yang terbaik.'",
                quest: "Bohong dikit ga papa lah ya. Padahal dari tadi pagi kerjaan lo cuma procrastinate dan bolak-balik buka tutup kulkas nyari ilham.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            },
            {
                rarity: "Namanya Juga Hidup",
                quote: "Pada akhirnya, The Sun menjanjikan kebahagiaan sejati buat lo yang terus berjalan.",
                quest: "Udah jalannya jauh, kebahagiaan aslinya masih loading. Ya udahlah jalanin aja, namanya juga hidup. Kalau capek ya rebahan, besok sambat lagi.",
                music: "https://open.spotify.com/playlist/0Lm8iFdhIpg1iQpInDAIaE?si=kpzjVSoMSZ-7VFjPcg4UOQ"
            }

        ]
    },
    "moon": {
        image: "image/2.jpg",
        title: "The Moon",
        variations: [
            {
                rarity: "Jam Rawan",
                quote: "Bulan melambangkan ketenangan malam hari, waktu yang tepat untuk mengistirahatkan fisik dan pikiran.",
                quest: "Istirahat apanya. Jam 2 pagi mata malah makin melek buat overthinking masa depan sambil nahan asam lambung.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Delulu is The Solulu",
                quote: "Cahaya bulan membimbing intuisimu. Dengarkan suara hatimu untuk menemukan jawaban.",
                quest: "Intuisi lu lagi error. Itu cuma skenario delulu yang lu karang sendiri sebelum tidur. Udah mending merem aja wir.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Doomscrolling",
                quote: "Malam hari adalah fase terbaik untuk melakukan refleksi diri dan meditasi.",
                quest: "Refleksi diri apanya, kerjaannya cuma doomscrolling FYP TikTok sampai jam 4 pagi terus besok paginya ngeluh 'gue butuh healing'.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Oversharing Jam 3",
                quote: "Di bawah sinar bulan, kejujuran batin dan sisi rentan manusia akan muncul ke permukaan.",
                quest: "Sisi rentan sih iya, tapi ga usah caper bikin story galau di Close Friend jam 3 pagi juga. Besok bangun pasti nyesel terus dihapus.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Krisis Jati Diri",
                quote: "Kartu The Moon muncul saat kamu sedang berada dalam fase pencarian jati diri yang membingungkan.",
                quest: "Nyari jati diri apaan, ini mah murni krisis finansial berkedok quarter-life crisis. Uang habis, bingung mau ngapain.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
                
            },
            {
                rarity: "Detektif Malam",
                quote: "Sisi gelap bulan menyimpan rahasia masa lalu yang belum sepenuhnya kamu lepaskan.",
                quest: "Ngaku aja lu lagi pake akun fake buat stalking mantan atau gebetan kan? Move on njir, dia udah bahagia sama yang lain.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            },
            {
                rarity: "GERD Vibe",
                quote: "Firasat buruk yang muncul di malam hari adalah cara tubuhmu memberikan sinyal bahaya.",
                quest: "Sinyal bahaya apanya, itu asam lambung lu naik gara-gara makan pedes campur kopi tadi sore. Minum obat sana.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            },
            {
                rarity: "Halu Tingkat Dewa",
                quote: "Bulan memicu imajinasi dan mimpi besar yang selama ini terpendam di alam bawah sadar.",
                quest: "Imajinasi sebelum tidur: jadi miliarder, punya rumah mewah. Realita pas bangun: telat ngantor, dompet isinya KTP doang.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            },
            {
                rarity: "Sobat Jompo",
                quote: "Energi lunar memberikan efek menenangkan bagi jiwa-jiwa yang kelelahan setelah seharian beraktivitas.",
                quest: "Menenangkan apanya, badan udah pegal semua, tulang kretek-kretek. Belum lagi mager mandi malam. Sobat jompo valid.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            },
            {
                rarity: "Mata Panda",
                quote: "Siklus bulan mempengaruhi ritme tidur alami tubuh, mengembalikan harmoni biologis.",
                quest: "Harmoni biologis ndasmu. Tiap malam overthinking 'besok makan apa ya' sampai jam 3 pagi. Pantes mata panda ga ilang-ilang.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Beban Keluarga",
                quote: "Jangan biarkan ketidakpastian masa depan membuatmu tersesat dalam kegelapan malam.",
                quest: "Gila aja ga tersesat, umur segini pencapaian masih nol, temen seangkatan udah pada pamer pencapaian, lu masih bingung cara bayar kosan.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            },
            {
                rarity: "Self-Sabotage",
                quote: "The Moon mengingatkan bahwa musuh terbesarmu bukanlah orang lain, melainkan ketakutanmu sendiri.",
                quest: "Ketakutan sendiri mah wajar. Yang ga wajar itu lu udah tau besok banyak kerjaan, tapi sengaja begadang nonton series. Penyakit emang.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Haus Validasi",
                quote: "Malam adalah waktu untuk menyendiri, menemukan kedamaian tanpa perlu validasi dari luar.",
                quest: "Menyendiri sih menyendiri, tapi tangan gatel nge-replay story orang nunggu dibales. Haus validasi banget sih hidup lu.",
                music: "https://open.spotify.com/playlist/3skzrcMkJEBTTG8b5IqZRP?si=caOTQlSNQMqqt2v0udiJwQ"
            },
            {
                rarity: "Sutradara Handal",
                quote: "Pikiran bawah sadarmu sedang memproses emosi kompleks melalui mimpi dan bayangan.",
                quest: "Emosi kompleks apaan. Lu cuma lagi bikin skenario menang berantem di kepala yang aslinya kejadian 5 tahun lalu. Udahan napa.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Korban Ghosting",
                quote: "Tidak semua hal yang bersinar di kegelapan adalah cahaya sungguhan, ada ilusi yang harus diwaspadai.",
                quest: "Sama kayak chat manis dia pas malam hari. Besok paginya juga lu di-ghosting lagi. Jangan gampang baper ah, capek.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Sistem Kebut Semalam",
                quote: "Beberapa pekerjaan terbaik justru diselesaikan dalam heningnya malam.",
                quest: "Bukan karena hening, emang lu nya aja yang deadliner. Sistem Kebut Semalam mulu, ntar kalau tipes yang repot sekeluarga njir.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Cukup Wir",
                quote: "Kamu tidak perlu menyelesaikan semua masalah hidupmu dalam satu malam. Tidurlah.",
                quest: "Nah ini valid. Tutup laptopnya, matiin HP. Dunia ga bakal kiamat kalau lu bales chatnya besok pagi. Sayangi kewarasan lu.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Lapar Tengah Malam",
                quote: "Insting primitif manusia sering kali bangkit saat bulan purnama mencapai puncaknya.",
                quest: "Insting primitif apaan, itu cuma lu yang tiba-tiba laper pengen pesen makanan jam 1 pagi. Gagal lagi deh niat iritnya.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Anxiety Attack",
                quote: "Bayangan di malam hari sering kali terlihat lebih besar dan menakutkan daripada aslinya.",
                quest: "Sama kayak masalah lu. Kesannya berat banget, padahal kalau dikerjain juga kelar. Kebanyakan ngeluh di Twitter doang sih.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Time Traveler",
                quote: "Waktu terasa berjalan lebih lambat di bawah sinar bulan, memberikan ruang untuk merenung.",
                quest: "Lambat dari mana? Perasaan baru merem 5 menit, tiba-tiba alarm udah bunyi jam 6 pagi. Merasa dirampok waktu gue njir.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Trust Issue",
                quote: "Intuisi lunar mengajarkanmu untuk mengenali siapa kawan dan siapa lawan di sekitarmu.",
                quest: "Ujung-ujungnya lu suudzon sama semua orang. Trust issue makin parah gara-gara keseringan dikhianatin ekspektasi sendiri.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Penyesalan Jam 12",
                quote: "Cahaya bulan mengungkap memori masa lalu yang selama ini terkubur dalam-dalam.",
                quest: "Makanya jangan sok-sokan buka galeri foto lama atau baca chat masa lalu. Nyesel kan sekarang? Nangis di pojokan dah sana.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Wacana Doang",
                quote: "Di malam hari, manusia cenderung membuat janji dan resolusi besar untuk keesokan harinya.",
                quest: "'Besok gue mau produktif ah.' Bullshit. Besoknya lu bangun jam 10, lemes, terus lanjut rebahan lagi. Wacana forever.",
                music: "https://open.spotify.com/playlist/4qu8SOhww4V42ePrCZYyp9?si=u_jEiaK6Q0aIpyQFSJRL8A"
            },
            {
                rarity: "Fake Healing",
                quote: "Energi bulan sangat cocok untuk melepaskan energi negatif dan melakukan self-healing.",
                quest: "Healing lu mah hedon kedok doang. Beli kopi mahal malem-malem, besoknya pusing duit habis. Itu bukan healing, itu nambah masalah.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            },
            {
                rarity: "Udah Lah Ya",
                quote: "Pada akhirnya, bulan mengajarkan kita untuk menerima bahwa kegelapan adalah bagian dari hidup.",
                quest: "Intinya terima nasib aja wir. Kalau emang hari ini hancur, ya udah mau gimana lagi. Tidur aja, besok kita sambat lagi.",
                music: "https://open.spotify.com/playlist/51MV1zcouVk7pi4xcZhrkI?si=Vu77fgz3TZaYUyO7ynuCzQ"
            }

        ]
    },

        "star": {
        image: "image/3.jpg",
        title: "The star",
        variations: [
            {
                rarity: "Manifesting Realistis",
                quote: "The Star membawa pesan bahwa alam semesta sedang mendengarkan semua harapan dan doamu.",
                quest: "Mendengarkan sih iya, tapi kalau doa lu pengen kaya raya padahal kerjaan lu cuma rebahan, semesta juga bingung mau ngabulinnya gimana wir. Gerak kek.",
                music: "https://open.spotify.com/playlist/2dHZPtwfohNUrdnyQxm5qm?si=U5Ax1Y-ET1u6tEHC_DixNg"
            },
            {
                rarity: "Healing Jalur BPJS",
                quote: "Kartu ini adalah simbol pemulihan batin. Waktunya untuk healing dan mencari kedamaian.",
                quest: "Healing ga harus ke Bali njir. Cukup tidur 8 jam, makan enak, sama stop overthinking mikirin omongan orang, itu udah healing termewah. Gratis lagi.",
                music: "https://open.spotify.com/playlist/2dHZPtwfohNUrdnyQxm5qm?si=U5Ax1Y-ET1u6tEHC_DixNg"
            },
            {
                rarity: "Survive Badai",
                quote: "The Star muncul sebagai pelangi yang menenangkan setelah badai hidup yang panjang.",
                quest: "Kemaren emang berat banget sih, tapi nyatanya lu masih hidup kan hari ini? Udah, nangisnya udahan. Mandi, cari duit lagi. Badai pasti berlalu.",
                music: "https://open.spotify.com/playlist/2dHZPtwfohNUrdnyQxm5qm?si=U5Ax1Y-ET1u6tEHC_DixNg"
            },
            {
                rarity: "Bintang Utara",
                quote: "Cahaya bintang ngasih petunjuk arah di tengah kegelapan dan kebingunganmu.",
                quest: "Gak usah mikir kejauhan 5 tahun ke depan mau jadi apa. Pikirin aja besok mau makan apa dan bisa bertahan hidup bulan ini. Itu aja udah pencapaian.",
                music: "https://open.spotify.com/playlist/2dHZPtwfohNUrdnyQxm5qm?si=U5Ax1Y-ET1u6tEHC_DixNg"
            },
            {
                rarity: "Cut Off Toxic",
                quote: "Saatnya melepaskan energi negatif dan memaafkan masa lalu yang menyakitkan.",
                quest: "Maafin aja kelakuan mereka yang dzalim, tapi ga usah temenan lagi. Cut off circle toxic itu penting demi kewarasan mental lu sendiri.",
                music: "https://open.spotify.com/playlist/2dHZPtwfohNUrdnyQxm5qm?si=U5Ax1Y-ET1u6tEHC_DixNg"
            },
            {
                rarity: "Harapan vs Realita",
                quote: "Bintang jatuh adalah momen kosmik yang pas buat make a wish dan berharap.",
                quest: "Harapan lu ketinggian kalau berharap tiba-tiba dapet warisan. Kerja waras aja dulu, minim-minim bisa bayar cicilan Paylater bulan ini tanpa telat.",
                music: "https://open.spotify.com/playlist/2dHZPtwfohNUrdnyQxm5qm?si=U5Ax1Y-ET1u6tEHC_DixNg"
            },
            {
                rarity: "Kedamaian Batin",
                quote: "Kartu ini simbol pikiran yang tenang dan berdamai dengan keadaan sekitar.",
                quest: "Pikiran lu bakal tenang kalau lu berani nge-mute akun-akun yang bikin lu insecure di IG. Jangan nyiksa diri sendiri ngelihatin story pamer mereka.",
                music: "https://open.spotify.com/playlist/0aelt5E7yBBzGpzqWuch86?si=ZLi7GFC5T7mc_EzPgTekmw"
            },
            {
                rarity: "Ide Cemerlang",
                quote: "Ide-ide segar dan inspirasi akan mengalir deras dari alam bawah sadarmu.",
                quest: "Idenya doang cemerlang, kalau cuma nyangkut di notes HP ya percuma. Beraniin diri buat eksekusi hari ini juga, walau hasilnya jelek yang penting mulai.",
                music: "https://open.spotify.com/playlist/0aelt5E7yBBzGpzqWuch86?si=ZLi7GFC5T7mc_EzPgTekmw"
            },
            {
                rarity: "Main Character",
                quote: "Lu adalah bintang yang bersinar terang dengan keunikan dan potensi lu sendiri.",
                quest: "Berhenti ngebandingin life chapter lu sama highlight IG orang lain. Lu punya timeline sendiri, jalanin aja pelan-pelan ga usah fomo ngikutin tren.",
                music: "https://open.spotify.com/playlist/0aelt5E7yBBzGpzqWuch86?si=ZLi7GFC5T7mc_EzPgTekmw"
            },
            {
                rarity: "Sobat Jompo",
                quote: "Di bawah langit berbintang, saatnya merestorasi energi tubuh yang habis dipakai seharian.",
                quest: "Restorasi tuh tidur matiin lampu, bukan malah nge-scroll TikTok sambil overthinking sampe ayam berkokok. Sayangi badan sama ginjal lu njir.",
                music: "https://open.spotify.com/playlist/0aelt5E7yBBzGpzqWuch86?si=ZLi7GFC5T7mc_EzPgTekmw"
            },
            {
                rarity: "Masih Ada Harapan",
                quote: "Selama masih ada bintang di langit, harapan untuk bangkit itu selalu terbuka.",
                quest: "Sesuram apapun kondisi dompet dan kerjaan lu sekarang, percaya deh masa krisis ini bakal lewat. Lu udah bertahan sejauh ini, tanggung kalau nyerah.",
                music: "https://open.spotify.com/playlist/0aelt5E7yBBzGpzqWuch86?si=ZLi7GFC5T7mc_EzPgTekmw"
            },
            {
                rarity: "Law of Attraction",
                quote: "Pikiran positif akan menarik hal-hal positif ke dalam hidupmu, begitu juga sebaliknya.",
                quest: "Kalau lu tiap hari isinya sambat mulu di second account, yang dateng ya aura negatif. Coba kurangi ngeluh seharinya aja, rasain bedanya di mood lu.",
                music: "https://open.spotify.com/playlist/0aelt5E7yBBzGpzqWuch86?si=ZLi7GFC5T7mc_EzPgTekmw"
            },
            {
                rarity: "Ikhlas Jalur Paksa",
                quote: "The Star mengajarkan kita untuk ikhlas dan berserah pada kehendak semesta.",
                quest: "Ikhlas itu pasrah setelah usaha mentok, bukan pasrah padahal baru juga nyoba sekali. Gas terus sampai lu beneran ditolak, baru ikhlasin.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Target Realistis",
                quote: "Langit malam yang cerah akan memperjelas visi dan tujuan utama hidupmu.",
                quest: "Tujuan hidup lu sekarang ga usah muluk-muluk pengen ngubah dunia. Bisa bayar tagihan tepat waktu dan ga nyusahin orangtua aja udah keren banget asli.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Porsi Rezeki",
                quote: "Setiap bintang punya waktu dan tempatnya sendiri untuk bersinar di angkasa.",
                quest: "Jadi ga usah iri ngelihat temen lu yang udah sukses duluan. Porsi rezeki udah ada yang ngatur logikanya, tugas lu cuma jemput doang pakai ikhtiar.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Spiritual Cleansing",
                quote: "Energi air dari kartu ini menyimbolkan pembersihan spiritual dari racun kehidupan.",
                quest: "Mandi air hangat itu pembersihan spiritual paling masuk akal. Daripada ngabisin duit buat staycation, mending bersihin kamar lu yang udah kayak kapal pecah itu.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Bangkit Wir",
                quote: "Lu udah ngelewatin fase paling hancur, sekarang murni waktunya buat bangkit perlahan.",
                quest: "Emang ancur banget kemaren mental lu. Tapi ngelihat lu masih mau bangun dari kasur hari ini, gue salut. Pelan-pelan aja, ga usah buru-buru membaik.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Vulnerable Era",
                quote: "The Star digambarkan tanpa busana, simbol ketulusan, kejujuran, dan tampil apa adanya.",
                quest: "Gak usah gengsi kelihatan susah atau belum sukses. Ngaku aja kalau lagi capek, minta tolong kalau emang butuh. Lu manusia biasa, bukan superhero.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Potensi Mager",
                quote: "Masa depan lu dipenuhi dengan potensi besar yang belum sepenuhnya terjamah.",
                quest: "Potensinya emang ada, sayangnya ketutup sama sifat mageran lu yang luar biasa. Coba deh satu jam aja fokus kerjain tugas yang tertunda dari minggu lalu.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Dilindungi Semesta",
                quote: "Alam semesta selalu bekerja di balik layar untuk membantu dan melindungi lu.",
                quest: "Bantuannya sering bentuknya dijauhin dari orang toxic. Jadi kalau ada temen yang tiba-tiba menjauh, syukurin aja, itu cara semesta nge-filter circle lu.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Keajaiban Kecil",
                quote: "Keajaiban kecil terjadi setiap hari di sekitarmu, asal kamu mau menyadarinya.",
                quest: "Keajaiban hari ini tuh lu dikasih kesehatan buat kerja dan beraktivitas. Jangan disepelein, banyak orang yang rela bayar mahal buat bisa sehat doang.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Self Love Dulu",
                quote: "Kasih sayang dan energi yang lu tuangkan ke semesta akan memantul kembali ke kehidupanmu.",
                quest: "Makanya sebelum lu care sama orang lain yang belum tentu peduli, care dulu sama diri sendiri. Kasih makan badan lu yang bener, jangan telat terus.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Hati Nurani",
                quote: "Bintang di langit selalu jadi kompas navigasi yang nggak pernah bohong soal arah.",
                quest: "Kompas hidup lu tuh hati nurani. Kalau lu ngerasa kerjaan atau circle lu sekarang udah ga beres, beraniin diri buat cabut. Jangan nyiksa diri sendiri.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Mode DND",
                quote: "Kesunyian malam di bawah bintang adalah selimut yang memberikan kenyamanan batin.",
                quest: "Nyaman banget emang kalau HP di-setting mode Do Not Disturb (DND). Coba deh lakuin sekarang, putus koneksi bentar dari huru-hara grup WA kerjaan.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            },
            {
                rarity: "Progress Lambat",
                quote: "Cahaya The Star mungkin ga seterang The Sun, tapi dia setia menemani di saat gelap gulita.",
                quest: "Sama kayak progress hidup lu. Emang lambat dan ga kelihatan mewah, tapi yang penting lu ga berhenti melangkah. Pelan-pelan juga bakal nyampe tujuannya.",
                music: "https://open.spotify.com/playlist/1bn6O6UpKiAV8veD4aCY9A?si=kH744hjtQgeDUdhHduRXmA"
            }
        ]
    },

        "lovers": {
        image: "image/5.jpg",
        title: "The lovers",
        variations: [
            {
                rarity: "Bucin Kasta Tertinggi",
                quote: "Cinta sejati teruji oleh waktu, kesabaran, dan jarak yang memisahkan.",
                quest: "Udah jalan tiga tahun lebih LDR-an, lu kira gampang nahan kangen campur overthinking? Salut sih, lu bucin elit kasta tertinggi. Pertahanin.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Dunia Milik Berdua",
                quote: "Dunia serasa milik berdua ketika The Lovers muncul dalam tebaran kartu.",
                quest: "Yang lain ngontrak wir. Muka lu kalau udah bucin emang ngeselin banget buat kaum jomblo, tapi gapapa, nikmatin aja masa-masa kasmaran lu.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Kandas Jalur Sadar",
                quote: "Terkadang melepaskan adalah bentuk cinta tertinggi yang bisa kamu berikan.",
                quest: "Udah kandas mah kandas aja. Ga usah pake narasi 'kita jaga jarak dulu buat perbaiki diri'. Bilang aja lu udah bosen dan pengen udahan.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Realita Patah Hati",
                quote: "The Lovers mengajarkan bahwa setiap pertemuan pasti memiliki risiko perpisahan.",
                quest: "Nangis di pojokan kamar gara-gara putus itu valid. Tapi besok tetep harus bangun pagi nyari duit. Patah hati tetep butuh dana, wir. Jangan manja.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Bucin Logis",
                quote: "Kehadirannya membawa warna baru dalam hidupmu yang tadinya monoton.",
                quest: "Iya warnanya pink cerah semua sampai lu lupa daratan. Bucin boleh, tolol jangan. Ingat password m-banking lu, jangan dikasih ke dia.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Pejuang Jarak",
                quote: "Jarak hanya memisahkan raga fisik, tapi tidak dengan hati yang saling bertaut.",
                quest: "Valid. Biarpun cuma modal video call tiap malem, kalau emang sama-sama komitmen ya bakal awet. Tinggal nunggu waktu ketemu aja, tahan kangennya.",
                music: "https://open.spotify.com/playlist/7mQfhmjEVcbd5ZE0CtYsiU?si=tfJsRRufRdyEkj8122880w"
            },
            {
                rarity: "Gagal Move On",
                quote: "Menyembuhkan patah hati butuh waktu, ruang, dan penerimaan diri yang tulus.",
                quest: "Gagal move on bertahun-tahun itu bukan setia, tapi lu nyiksa diri sendiri. Hapus tuh nomornya, blokir IG-nya. Cari yang baru, selesai.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Problematik Tapi Sayang",
                quote: "Dalam kartu ini, dua jiwa saling melengkapi kekurangan dan kelemahan masing-masing.",
                quest: "Dia yang kurang peka, lu yang kelebihan overthinking. Cocok udah, pasangan bucin paling problematik tapi saling sayang. Lanjutin aja dramanya.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Ujian Tahunan",
                quote: "Menjaga hubungan agar tetap hangat adalah pekerjaan seumur hidup.",
                quest: "Apalagi kalau udah masuk tahun ketiga, ujiannya bukan lagi orang ketiga, tapi rasa bosen. Pinter-pinter cari suasana baru aja biar ga hambar.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Effort Berujung Kandas",
                quote: "Pengorbanan dalam cinta tidak selalu berbuah manis atau sesuai ekspektasi.",
                quest: "Udah effort 100%, berkorban materi sama waktu, eh malah ditinggal nikah. Nasib lu emang kandas mulu, mending fokus benerin karir dulu aja lah.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Senyum-Senyum Sendiri",
                quote: "Cinta membuat hal-hal kecil dan sederhana terasa sangat berarti.",
                quest: "Dichat 'udah makan belum?' aja senyumnya sampai telinga. Bucin akut lu njir, tapi yaudahlah yang penting lu bahagia. Jangan lupa nafas.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "HTS Tragis",
                quote: "Kejelasan status adalah hak setiap orang dalam sebuah hubungan.",
                quest: "HTS-an berbulan-bulan, pas ditinggal ga bisa marah karena emang bukan siapa-siapa. Kandas tanpa pernah jadian itu sakitnya nembus ginjal.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Support System",
                quote: "Saling mendukung di masa sulit adalah kunci dari hubungan yang sehat.",
                quest: "Support system lu mantep bener. Apa-apa dikabarin, apa-apa disemangatin. Tolong awet ya, gue capek ngelihat lu galau di timeline.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Awas Lupa",
                quote: "Setiap perayaan adalah pengingat akan komitmen yang telah dibuat bersama.",
                quest: "Jangan sampai lupa tanggal anniversary. Apalagi kalau udah tahunan, lupa tanggal jadian itu red flag nyari perkara. Catet di kalender HP lu sekarang.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Kangen Berat",
                quote: "Rindu adalah harga mahal yang harus dibayar untuk sebuah komitmen jarak jauh.",
                quest: "Nahan kangen emang ga enak, apalagi lihat orang lain pada malmingan. Tapi ganjaran buat yang setia di LDR itu manis banget ntar pas ketemu.",
                music: "https://open.spotify.com/playlist/7mQfhmjEVcbd5ZE0CtYsiU?si=tfJsRRufRdyEkj8122880w"
            },
            {
                rarity: "Wajib Militer",
                quote: "Beberapa orang hadir hanya sebagai pelajaran hidup, bukan sebagai tujuan akhir.",
                quest: "Kalau hubungan udah toxic dan nyakitin terus, putusin. Lu pacaran apa ikut wajib militer? Kandas itu kadang jalan terbaik buat nyelametin mental lu.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Lem Tikus",
                quote: "The Lovers menunjukkan keselarasan dan sinkronisasi yang sempurna antara dua manusia.",
                quest: "Pake baju couple, foto profil couple, kemana-mana nempel. Lu berdua udah kayak lem tikus. Bucinnya kebangetan tapi lucu sih lihatnya.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Pondasi Mahal",
                quote: "Kepercayaan adalah fondasi utama yang tak boleh retak sedikitpun.",
                quest: "Hubungan yang udah awet bertahun-tahun itu mahal harganya. Jangan iseng ngerusak kepercayaan cuma gara-gara penasaran sama orang baru. Rugi bandar lu.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Quality Time",
                quote: "Hanya dengan menatap matanya, semua lelah dan penatmu sirna seketika.",
                quest: "Ciee yang love language-nya quality time. Ngelihat muka dia di layar HP aja udah bikin lu semangat lagi ngerjain tugas. Gas terus wir.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Kandas Demi Kewarasan",
                quote: "Memaksakan hubungan yang tidak sejalan hanya akan melukai kedua belah pihak.",
                quest: "Kalau emang udah ga sefrekuensi, lepasin. Nangis sehari dua hari gapapa, daripada lu makan ati bertahun-tahun. Kandas demi kewarasan itu keputusan cerdas.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Standar Bucin",
                quote: "Ketulusan cinta tidak diukur dari seberapa mahal barang yang diberikan.",
                quest: "Dikasih pap foto muka jelek aja lu udah girang banget. Standar bahagia orang bucin emang beda dari manusia normal. Awet-awet lu berdua.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Ego vs LDR",
                quote: "Komunikasi yang transparan akan mendekatkan dua hati yang berjauhan.",
                quest: "Kalau lagi LDR, jangan keseringan silent treatment. Masalah sepele bisa jadi gede gara-gara lu gengsi balas chat. Turunin ego lu, ketemuan juga susah.",
                music: "https://open.spotify.com/playlist/7mQfhmjEVcbd5ZE0CtYsiU?si=tfJsRRufRdyEkj8122880w"
            },
            {
                rarity: "Langganan Disakitin",
                quote: "Patah hati mengajarkan kita untuk lebih tegas dan selektif dalam memilih pasangan.",
                quest: "Udah tau diselingkuhin masih aja dimaafin dengan alasan 'tapi aku sayang'. Itu namanya lu langganan disakitin. Udahan aja, lu berhak dapet yang lebih waras.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Terima Apa Adanya",
                quote: "Cinta sejati menerima masa lalumu yang kelam dan mendukung masa depanmu yang cerah.",
                quest: "Kalau dia bisa nerima sisi tergelap lu dan tetep milih lu, fix jangan dilepas. Susah nyari orang yang bucinnya se-effort itu jaman sekarang.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Bab Kesimpulan",
                quote: "Menghadapi rintangan dan badai bersama akan memperkuat ikatan batin.",
                quest: "Udah ngelewatin berbagai macam drama, berantem, baikan lagi, berantem lagi. Ibarat ngerjain laporan, hubungan lu udah masuk bab kesimpulan. Solid banget.",
                music: "https://open.spotify.com/playlist/7mQfhmjEVcbd5ZE0CtYsiU?si=tfJsRRufRdyEkj8122880w"
            },
            {
                rarity: "Tempat Pulang",
                quote: "Kehadirannya memberikan rasa aman dan menjadi tempat pulang paling nyaman.",
                quest: "Capek ngadepin dunia, ujung-ujungnya ngadu ke dia. Terus lu di-puk-puk virtual. Bucin yang membawa kedamaian emang the best sih.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Kedewasaan Diuji",
                quote: "Tidak semua kisah cinta berakhir bahagia seperti cerita di negeri dongeng.",
                quest: "Realitanya, banyak yang berakhir kandas di block WA dan saling sindir di story IG. Kedewasaan lu diuji pas lagi putus, jangan norak.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            },
            {
                rarity: "Mental Baja",
                quote: "Kesetiaan adalah ujian terberat bagi mereka yang sedang terpisahkan jarak.",
                quest: "Kalau lu bisa jaga mata dan jaga hati pas dia ga ada di deket lu, lu pantes dapet apresiasi. Pejuang LDR itu mentalnya baja banget.",
                music: "https://open.spotify.com/playlist/7mQfhmjEVcbd5ZE0CtYsiU?si=tfJsRRufRdyEkj8122880w"
            },
            {
                rarity: "Jalur Langit",
                quote: "Dalam setiap doa yang terucap, namanya selalu menjadi yang pertama disebut.",
                quest: "Jalur langit emang ga pernah salah. Bucin paling elit itu pas lu diem-diem masukin nama dia di setiap doa lu sehabis sholat. Menyala bucinku.",
                music: "https://open.spotify.com/playlist/7HthdZk72izNS4Fj0dCsAQ?si=Ovb46K3FRLmxPOyJ_pvciA"
            },
            {
                rarity: "Fase Penerimaan",
                quote: "Waktu akan perlahan menyembuhkan luka yang tak terlihat oleh mata telanjang.",
                quest: "Mungkin sekarang kerasa hancur banget gara-gara kandas. Tapi percaya deh, beberapa bulan lagi lu bakal ngetawain kebodohan lu nangisin dia. Semangat move on.",
                music: "https://open.spotify.com/playlist/0ZDvCiQ7i9rFGTm0CZHzFD?si=BtnJgBfjSjOy_2vUTHUnpg"
            }
        ]
    }
    
    // "star": {
    //     image: "image/3.jpg",
    //     title: "The star",
    //     variations: [
    //         {
    //             rarity: "Deep Intuition",
    //             quote: "Ada pesan di balik kegelisahan. Jangan paksa otakmu berpikir rasional ketika intuisimu sedang memberi peringatan.",
    //             quest: "Jauhkan HP-mu 30 menit sebelum tidur malam ini. Dengarkan suara sekitarmu.",
    //             music: "https://open.spotify.com/track/5uCax9HTNlzGybIStD3vDh"
    //         }
    //     ]
    // }
    // Tambahkan objek kartu lain di sini (star, lovers, dll) sesuai kebutuhan
};

/* =========================================
   2. LOGIKA INISIALISASI & RENDER DOM
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
    // A. Membaca parameter URL (Contoh: web.com/?card=sun)
    const urlParams = new URLSearchParams(window.location.search);
    const cardKey = urlParams.get('card') || 'sun'; // Jika tidak ada parameter, default ke 'sun'

    // B. Mengambil data dari database
    const cardData = tarotDatabase[cardKey];

    // Jika parameter kartu tidak ada di database, hentikan proses (bisa diganti dengan redirect)
    if (!cardData) {
        console.error("Kartu tidak ditemukan di database.");
        return; 
    }

    // C. Sistem Gacha: Pilih 1 variasi secara acak dari array 'variations'
    const randomIndex = Math.floor(Math.random() * cardData.variations.length);
    const selectedVibe = cardData.variations[randomIndex];

    // D. Injeksi data ke dalam elemen HTML
    document.getElementById('cardImage').src = cardData.image;
    document.getElementById('cardTitle').textContent = cardData.title;
    document.getElementById('rarityTag').textContent = selectedVibe.rarity;
    document.getElementById('quote').textContent = `"${selectedVibe.quote}"`;
    document.getElementById('quest').textContent = selectedVibe.quest;
    document.getElementById('musicLink').href = selectedVibe.music;

    // E. Setup Interaksi Animasi
    setupCardInteraction();
});

/* =========================================
   3. LOGIKA ANIMASI & INTERAKSI (KLIK)
   ========================================= */
function setupCardInteraction() {
    const card3D = document.getElementById('tarotCard');
    let isFlipped = false; // Mencegah user klik berkali-kali

    if (!card3D) return;

    card3D.addEventListener('click', () => {
        // Hentikan jika kartu sudah dalam posisi terbuka
        if (isFlipped) return; 
        
        isFlipped = true;

        // 1. Haptic Feedback awal saat disentuh (Getar pendek)
        if (navigator.vibrate) navigator.vibrate(50);

        // 2. Memicu putaran 3D (CSS Transition berjalan selama 1.2 detik)
        card3D.classList.add('flipped');

        // 3. Menunggu putaran hampir selesai, lalu memunculkan teks
        // Waktu 1000ms dipilih agar teks mulai muncul sesaat sebelum kartu benar-benar berhenti berputar
        setTimeout(() => {
            
            // Menambahkan class untuk meredupkan gambar latar dan memunculkan teks
            card3D.classList.add('revealed');
            
            // Haptic Feedback kedua (Pola getar magis: getar, jeda, getar)
            if (navigator.vibrate) navigator.vibrate([30, 60, 30]);

        }, 1000); 
    });
}
