const recipes = [
 {id:"ayam-saus",name:"Ayam Saus Gurih",category:"Lauk",time:30,difficulty:"Mudah",portions:3,featured:1,image:"ayam-saus.jpg",description:"Potongan ayam berbalut saus manis gurih dengan bawang bombai. Nikmat untuk lauk nasi hangat.",ingredients:[["ayam fillet, potong kecil",350,"g"],["bawang bombai, iris",1,"buah"],["bawang putih, cincang",3,"siung"],["saus tomat",3,"sdm"],["saus sambal",1,"sdm"],["kecap manis",2,"sdm"],["garam dan lada",1,"secukupnya"],["tepung maizena",2,"sdm"]],steps:["Bumbui ayam dengan garam dan lada, lalu baluri tipis dengan maizena.","Goreng ayam hingga matang dan berwarna keemasan. Tiriskan.","Tumis bawang putih dan bawang bombai sampai harum dan sedikit layu.","Masukkan saus tomat, saus sambal, kecap manis, dan sedikit air. Aduk rata.","Masukkan ayam, aduk sampai saus melapisi ayam. Cicipi dan sajikan hangat."]},
 {id:"mac-cheese",name:"Mac and Cheese Creamy",category:"Makanan utama",time:25,difficulty:"Mudah",portions:2,featured:2,image:"mac-cheese.jpg",description:"Makaroni dengan saus keju lembut dan creamy. Comfort food praktis untuk makan siang atau malam.",ingredients:[["makaroni",180,"g"],["susu cair",250,"ml"],["keju cheddar parut",100,"g"],["mentega",1,"sdm"],["tepung terigu",1,"sdm"],["bawang putih bubuk",0.5,"sdt"],["garam dan lada",1,"secukupnya"]],steps:["Rebus makaroni dalam air mendidih hingga al dente, lalu tiriskan.","Lelehkan mentega dengan api kecil. Tambahkan tepung dan aduk sekitar satu menit.","Tuang susu sedikit demi sedikit sambil diaduk agar tidak menggumpal.","Masukkan keju dan bawang putih bubuk. Aduk sampai saus mengental dan keju meleleh.","Masukkan makaroni, bumbui dengan garam dan lada, lalu sajikan selagi hangat."]},
 {id:"tempe-mendoan",name:"Tempe Goreng Daun Bawang",category:"Camilan",time:20,difficulty:"Mudah",portions:3,featured:3,image:"tempe-mendoan.jpg",description:"Tempe berbalut adonan berbumbu dan daun bawang. Enak untuk camilan sore atau pendamping makan.",ingredients:[["tempe, iris tipis",250,"g"],["tepung terigu",100,"g"],["tepung beras",2,"sdm"],["daun bawang, iris",2,"batang"],["bawang putih, haluskan",2,"siung"],["ketumbar bubuk",0.5,"sdt"],["air",150,"ml"],["garam",0.5,"sdt"],["minyak untuk menggoreng",1,"secukupnya"]],steps:["Campurkan tepung terigu, tepung beras, bawang putih, ketumbar, garam, dan air hingga menjadi adonan.","Masukkan irisan daun bawang, lalu aduk rata.","Celupkan tempe ke adonan hingga terlapisi.","Goreng dalam minyak panas dengan api sedang hingga bagian luar keemasan. Untuk tekstur mendoan yang lembut, jangan terlalu lama.","Tiriskan dan sajikan bersama cabai rawit atau sambal kecap."]},
 {id:"tempe-kacang-panjang",name:"Tumis Tempe Kacang Panjang",category:"Lauk",time:20,difficulty:"Mudah",portions:3,featured:4,image:"tempe-kacang-panjang.jpg",description:"Tumis rumahan yang hemat dan mengenyangkan, dengan kacang panjang renyah serta tempe gurih.",ingredients:[["tempe, potong dadu",200,"g"],["kacang panjang, potong",200,"g"],["bawang merah, iris",4,"siung"],["bawang putih, iris",2,"siung"],["cabai merah, iris",2,"buah"],["kecap manis",2,"sdm"],["air",100,"ml"],["garam dan gula",1,"secukupnya"],["minyak",1,"sdm"]],steps:["Goreng tempe sebentar sampai permukaannya sedikit kecokelatan, lalu sisihkan.","Tumis bawang merah, bawang putih, dan cabai hingga harum.","Masukkan kacang panjang dan aduk selama beberapa menit.","Tambahkan tempe, kecap manis, air, garam, dan sedikit gula.","Masak hingga kacang panjang matang tetapi masih sedikit renyah. Koreksi rasa sebelum disajikan."]},
 {id:"kwetiau-goreng",name:"Kwetiau Goreng Rumahan",category:"Makanan utama",time:20,difficulty:"Mudah",portions:2,featured:5,image:"kwetiau-goreng.jpg",description:"Kwetiau gurih dengan telur, sayuran, dan bumbu sederhana. Cepat dibuat saat ingin makan yang praktis.",ingredients:[["kwetiau basah",300,"g"],["telur",2,"butir"],["sawi hijau",1,"ikat kecil"],["kol, iris",100,"g"],["bawang putih, cincang",2,"siung"],["kecap manis",2,"sdm"],["saus tiram",1,"sdm"],["lada dan garam",1,"secukupnya"],["minyak",1,"sdm"]],steps:["Pisahkan kwetiau perlahan agar tidak menggumpal. Jika terlalu kaku, bilas sebentar dengan air hangat lalu tiriskan.","Panaskan minyak, tumis bawang putih sampai harum.","Masukkan telur dan orak-arik. Tambahkan kol dan sawi, masak hingga sedikit layu.","Masukkan kwetiau, kecap manis, saus tiram, lada, dan garam.","Aduk cepat dengan api sedang sampai bumbu merata dan kwetiau panas. Sajikan segera."]},
 {id:"nasi-goreng",name:"Nasi Goreng Sosis",category:"Makanan utama",time:15,difficulty:"Mudah",portions:2,featured:6,image:"nasi-goreng.jpg",description:"Menu andalan dari nasi sisa semalam, telur, dan sosis. Bumbunya fleksibel sesuai stok dapur.",ingredients:[["nasi putih dingin",400,"g"],["sosis, iris",2,"buah"],["telur",2,"butir"],["bawang putih, cincang",2,"siung"],["bawang merah, iris",3,"siung"],["kecap manis",2,"sdm"],["cabai, iris (opsional)",2,"buah"],["garam dan lada",1,"secukupnya"],["minyak",1,"sdm"]],steps:["Panaskan minyak. Tumis bawang putih, bawang merah, dan cabai sampai harum.","Masukkan sosis, tumis sampai sedikit kecokelatan.","Geser bahan ke sisi wajan, masukkan telur, lalu orak-arik sampai matang.","Masukkan nasi dingin dan kecap manis. Aduk sambil memecah gumpalan nasi.","Bumbui dengan garam dan lada. Aduk sampai panas merata, lalu sajikan dengan sayuran segar jika ada."]},
 {id:"cookies-cokelat",name:"Cookies Choco Chip",category:"Camilan",time:30,difficulty:"Sedang",portions:8,featured:7,image:"cookies-cokelat.jpg",description:"Cookies rumahan dengan pinggiran keemasan dan potongan cokelat. Diamkan sebentar setelah dipanggang agar teksturnya set.",ingredients:[["tepung terigu",180,"g"],["mentega suhu ruang",100,"g"],["gula palem",80,"g"],["gula pasir",40,"g"],["telur",1,"butir"],["chocolate chips",100,"g"],["baking soda",0.5,"sdt"],["vanila",0.5,"sdt"],["garam",1,"sejumput"]],steps:["Panaskan oven ke 175°C. Siapkan loyang beralas kertas panggang.","Aduk mentega, gula palem, dan gula pasir sampai tercampur lembut.","Masukkan telur dan vanila, lalu aduk rata.","Campur tepung, baking soda, dan garam. Masukkan ke adonan, aduk secukupnya, lalu tambahkan chocolate chips.","Bentuk bulatan adonan dan beri jarak di loyang. Panggang 10–13 menit sampai pinggirnya keemasan.","Diamkan di loyang beberapa menit sebelum dipindahkan agar cookies tidak mudah hancur."]},
 {id:"martabak-mini",name:"Martabak Mini Manis",category:"Camilan",time:35,difficulty:"Sedang",portions:6,featured:8,image:"martabak-mini.jpg",description:"Martabak mini dengan topping cokelat, kacang, atau keju. Cocok dibuat untuk camilan bersama keluarga.",ingredients:[["tepung terigu",200,"g"],["gula pasir",40,"g"],["telur",1,"butir"],["susu cair atau air",250,"ml"],["baking powder",0.5,"sdt"],["ragi instan",0.5,"sdt"],["garam",1,"sejumput"],["margarin",2,"sdm"],["meses, keju atau kacang",1,"secukupnya"],["susu kental manis",1,"secukupnya"]],steps:["Campur tepung, gula, baking powder, ragi, telur, dan susu. Aduk sampai licin.","Diamkan adonan sekitar 30 menit hingga muncul gelembung kecil.","Panaskan cetakan atau teflon kecil dengan api kecil. Olesi tipis margarin.","Tuang adonan. Tunggu hingga lubang-lubang terbentuk dan bagian atas mulai mengering.","Taburi sedikit gula, tutup sebentar sampai matang, lalu angkat.","Olesi margarin dan tambahkan topping pilihan serta susu kental manis."]},
 {id:"blue-lemonade",name:"Blue Lemonade Sparkling",category:"Minuman",time:5,difficulty:"Mudah",portions:2,featured:9,image:"blue-lemonade.jpg",description:"Minuman lemon dingin berwarna biru dengan sensasi segar. Gunakan sirup biru nonalkohol dan soda untuk efek sparkling.",ingredients:[["sirup blue curaçao nonalkohol / sirup biru",4,"sdm"],["air lemon",2,"sdm"],["air soda dingin",400,"ml"],["es batu",1,"secukupnya"],["irisan lemon",2,"iris"]],steps:["Isi dua gelas dengan es batu.","Bagi sirup biru dan air lemon ke dalam gelas.","Tuang air soda dingin perlahan, lalu aduk ringan.","Hias dengan irisan lemon dan sajikan segera. Sesuaikan sirup dengan tingkat manis yang diinginkan."]},
 {id:"es-kuwut",name:"Es Kuwut Melon",category:"Minuman",time:10,difficulty:"Mudah",portions:2,featured:10,image:"es-kuwut.jpg",description:"Minuman segar dengan melon, jeruk nipis, biji selasih, dan es. Pas untuk cuaca panas.",ingredients:[["melon, serut",200,"g"],["air matang dingin",400,"ml"],["air jeruk nipis",2,"sdm"],["biji selasih, rendam",1,"sdm"],["sirup melon atau gula cair",3,"sdm"],["es batu",1,"secukupnya"],["daun mint (opsional)",2,"lembar"]],steps:["Rendam biji selasih dalam air sampai mengembang, lalu tiriskan.","Masukkan melon serut ke dalam gelas atau wadah.","Tambahkan air dingin, air jeruk nipis, dan sirup melon. Aduk rata.","Masukkan biji selasih dan es batu.","Cicipi, sesuaikan rasa manis dan asam, lalu beri daun mint bila suka."]},
 {id:"bakwan-jagung",name:"Bakwan Jagung Renyah",category:"Camilan",time:25,difficulty:"Mudah",portions:4,featured:11,image:"bakwan-jagung.jpg",description:"Bakwan jagung dengan pinggiran keemasan, rasa manis jagung, dan aroma daun bawang. Sajikan selagi hangat bersama cabai rawit.",ingredients:[["jagung manis, pipil",2,"buah"],["tepung terigu",100,"g"],["tepung beras",2,"sdm"],["telur",1,"butir"],["daun bawang, iris",2,"batang"],["bawang putih, haluskan",2,"siung"],["ketumbar bubuk",0.5,"sdt"],["air",80,"ml"],["garam dan lada",1,"secukupnya"],["minyak untuk menggoreng",1,"secukupnya"]],steps:["Pipil jagung, lalu tekan sebagian pipilan dengan garpu agar rasa jagung menyatu dengan adonan.","Campurkan jagung, tepung terigu, tepung beras, telur, daun bawang, bawang putih, ketumbar, garam, dan lada.","Tambahkan air sedikit demi sedikit sampai adonan kental dan bisa disendok.","Panaskan minyak dengan api sedang. Sendokkan adonan ke minyak panas dan pipihkan sedikit.","Goreng sampai kedua sisi keemasan dan matang. Tiriskan di rak atau tisu dapur."]},
 {id:"es-jeruk",name:"Es Jeruk Segar",category:"Minuman",time:5,difficulty:"Mudah",portions:2,featured:12,image:"es-jeruk.jpg",description:"Minuman jeruk dingin dengan rasa manis-asam yang ringan. Gunakan jeruk segar dan atur gula sesuai tingkat kemanisan buah.",ingredients:[["jeruk manis",4,"buah"],["air matang dingin",150,"ml"],["gula cair atau madu",1,"sdm"],["es batu",1,"secukupnya"],["irisan jeruk untuk hiasan",2,"iris"]],steps:["Cuci jeruk, lalu belah dan peras airnya. Saring biji serta ampas kasar.","Campur air jeruk dengan air dingin dan gula cair atau madu.","Aduk sampai gula larut, lalu cicipi dan sesuaikan rasa.","Masukkan es batu ke gelas dan tuangkan es jeruk.","Hias dengan irisan jeruk dan sajikan segera."]},
 {id:"susu-stroberi",name:"Susu Stroberi Dingin",category:"Minuman",time:8,difficulty:"Mudah",portions:2,featured:13,image:"susu-stroberi.jpg",description:"Susu dingin berlapis stroberi dengan rasa creamy dan buah yang segar. Stroberi segar atau beku sama-sama bisa digunakan.",ingredients:[["stroberi segar atau beku",150,"g"],["susu cair dingin",400,"ml"],["gula atau madu",1,"sdm"],["air lemon",1,"sdt"],["es batu",1,"secukupnya"]],steps:["Cuci dan buang tangkai stroberi. Sisihkan satu atau dua buah untuk hiasan bila ada.","Haluskan stroberi dengan gula atau madu dan air lemon hingga menjadi saus buah.","Tuangkan saus stroberi ke dasar dua gelas.","Tambahkan es batu lalu tuang susu dingin perlahan agar terbentuk lapisan warna.","Aduk sebelum diminum. Simpan dalam keadaan dingin dan habiskan pada hari yang sama."]},
 {id:"soto-ayam",name:"Soto Ayam Rumahan",category:"Makanan utama",time:45,difficulty:"Sedang",portions:4,featured:14,image:"soto-ayam.jpg",description:"Soto ayam berkuah kuning dengan suwiran ayam, tauge, telur, dan perasan jeruk nipis. Kuah gurihnya cocok disantap dengan nasi hangat.",ingredients:[["ayam",400,"g"],["air",1,"liter"],["bawang merah",5,"siung"],["bawang putih",3,"siung"],["kunyit",2,"cm"],["jahe",2,"cm"],["serai, memarkan",1,"batang"],["daun salam",2,"lembar"],["garam dan merica",1,"secukupnya"],["tauge, seduh",100,"g"],["telur rebus",2,"butir"],["daun bawang dan seledri",1,"secukupnya"],["jeruk nipis",1,"buah"]],steps:["Rebus ayam dalam air sampai matang. Angkat ayam dan sisihkan kaldunya.","Haluskan bawang merah, bawang putih, kunyit, dan jahe. Tumis bumbu hingga harum.","Masukkan bumbu tumis ke kaldu bersama serai dan daun salam. Didihkan perlahan selama 15–20 menit.","Suwir ayam yang sudah matang, lalu masukkan kembali ke kuah. Bumbui dengan garam dan merica.","Siapkan tauge, telur rebus, daun bawang, dan seledri di mangkuk. Siram dengan kuah panas dan ayam.","Sajikan dengan nasi, jeruk nipis, dan sambal bila suka."]},
 {id:"bola-cokelat",name:"Bola Cokelat Crispy",category:"Camilan",time:30,difficulty:"Sedang",portions:8,featured:15,image:"bola-cokelat.jpg",description:"Bola camilan berlapis tepung roti dengan isian cokelat lumer. Dinginkan sebelum digoreng agar bentuknya lebih kokoh.",ingredients:[["roti tawar tanpa pinggiran",8,"lembar"],["susu kental manis",3,"sdm"],["cokelat batang, potong dadu",100,"g"],["tepung terigu",4,"sdm"],["air",5,"sdm"],["tepung roti",100,"g"],["minyak untuk menggoreng",1,"secukupnya"]],steps:["Remas roti tawar hingga halus, lalu campurkan susu kental manis sampai bisa dipadatkan. Jika terlalu kering, tambahkan sedikit susu.","Ambil sedikit adonan roti, pipihkan, beri potongan cokelat di tengah, lalu bulatkan rapat.","Campur tepung terigu dengan air hingga menjadi adonan pencelup yang tidak terlalu encer.","Celupkan bola roti ke adonan tepung, lalu gulingkan ke tepung roti sampai tertutup rata.","Dinginkan bola selama 15 menit agar lebih kokoh.","Goreng dalam minyak panas dengan api sedang sampai keemasan. Tiriskan dan tunggu sebentar sebelum dimakan karena isi cokelat sangat panas."]},
 {id:"mie-goreng-spesial",name:"Mi Goreng Spesial",category:"Makanan utama",time:20,difficulty:"Mudah",portions:2,featured:16,image:"mie-goreng-spesial.jpg",description:"Mi goreng rumahan dengan telur, sayuran, sosis, dan taburan bawang goreng. Cocok untuk makan cepat dengan bahan yang fleksibel.",ingredients:[["mi telur kering",200,"g"],["telur",2,"butir"],["sosis, iris",2,"buah"],["kol, iris",100,"g"],["sawi hijau",1,"ikat kecil"],["bawang putih, cincang",2,"siung"],["kecap manis",2,"sdm"],["saus tiram",1,"sdm"],["bawang goreng",1,"secukupnya"],["minyak, garam, dan lada",1,"secukupnya"]],steps:["Rebus mi sesuai petunjuk kemasan hingga matang tetapi tidak lembek. Tiriskan dan beri sedikit minyak agar tidak lengket.","Campur mi dengan kecap manis dan saus tiram.","Panaskan minyak, tumis bawang putih sampai harum lalu masukkan sosis.","Masukkan telur dan orak-arik. Tambahkan kol serta sawi, masak hingga sedikit layu.","Masukkan mi berbumbu, aduk dengan api sedang sampai semua bahan tercampur dan panas.","Koreksi rasa, lalu sajikan dengan bawang goreng."]},
 {id:"ayam-crispy",name:"Ayam Goreng Crispy",category:"Lauk",time:40,difficulty:"Sedang",portions:3,featured:17,image:"ayam-crispy.jpg",description:"Ayam goreng dengan lapisan tepung renyah dan bumbu sederhana. Kunci tekstur garing adalah minyak cukup panas dan ayam tidak memenuhi wajan.",ingredients:[["ayam, potong kecil",500,"g"],["bawang putih, haluskan",3,"siung"],["garam",1,"sdt"],["lada bubuk",0.5,"sdt"],["tepung terigu",150,"g"],["tepung maizena",50,"g"],["baking powder",0.5,"sdt"],["air dingin",100,"ml"],["minyak untuk menggoreng",1,"secukupnya"]],steps:["Lumuri ayam dengan bawang putih, garam, dan lada. Diamkan minimal 15 menit di lemari es.","Campurkan tepung terigu, maizena, dan baking powder dalam wadah.","Ambil sedikit campuran tepung, beri air dingin hingga menjadi adonan pencelup.","Balur ayam dengan tepung kering, celup cepat ke adonan basah, lalu balur kembali dengan tepung kering sambil ditekan ringan.","Goreng dalam minyak panas dengan api sedang sampai lapisan keemasan dan ayam matang hingga bagian dalam.","Tiriskan di rak. Pastikan ayam matang merata sebelum disajikan."]},
 {id:"pancake-pisang",name:"Pancake Pisang Lembut",category:"Camilan",time:20,difficulty:"Mudah",portions:3,featured:18,image:"pancake-pisang.jpg",description:"Pancake empuk dengan pisang manis. Sajikan dengan madu atau sedikit sirup sebagai sarapan atau camilan.",ingredients:[["tepung terigu",150,"g"],["pisang matang",2,"buah"],["telur",1,"butir"],["susu cair",180,"ml"],["gula pasir",1,"sdm"],["baking powder",1,"sdt"],["garam",1,"sejumput"],["mentega leleh",1,"sdm"],["madu atau sirup",1,"secukupnya"]],steps:["Haluskan pisang dengan garpu di dalam mangkuk.","Masukkan telur, susu, dan mentega leleh. Aduk sampai tercampur.","Tambahkan tepung, gula, baking powder, dan garam. Aduk secukupnya; adonan tidak harus benar-benar licin.","Panaskan teflon anti lengket dengan api kecil dan olesi sedikit mentega.","Tuang satu sendok sayur adonan. Balik saat muncul gelembung di permukaan dan tepinya mulai set.","Masak sisi lainnya sampai matang. Sajikan bertumpuk dengan irisan pisang dan madu bila suka."]},
 {id:"sup-ayam-krim",name:"Sup Ayam Creamy",category:"Makanan utama",time:35,difficulty:"Mudah",portions:4,featured:19,image:"sup-ayam-krim.jpg",description:"Sup ayam lembut dengan wortel, kentang, dan kuah susu yang hangat. Sayuran bisa disesuaikan dengan bahan yang tersedia.",ingredients:[["ayam tanpa tulang, potong kecil",300,"g"],["wortel, potong dadu",2,"buah"],["kentang, potong dadu",2,"buah"],["bawang bombai, cincang",0.5,"buah"],["bawang putih, cincang",2,"siung"],["kaldu ayam atau air",700,"ml"],["susu cair",200,"ml"],["tepung terigu",1,"sdm"],["mentega",1,"sdm"],["garam, lada, dan daun bawang",1,"secukupnya"]],steps:["Lelehkan mentega dalam panci. Tumis bawang bombai dan bawang putih sampai harum.","Masukkan ayam, aduk sampai permukaan berubah warna.","Tambahkan tepung dan aduk sebentar. Tuangkan kaldu sedikit demi sedikit sambil diaduk.","Masukkan wortel dan kentang. Didihkan lalu kecilkan api sampai sayuran empuk dan ayam matang.","Tuang susu, aduk perlahan, lalu masak dengan api kecil tanpa mendidih bergolak.","Bumbui dengan garam dan lada. Taburi daun bawang dan sajikan hangat."]}
,
 {id:"ayam-teriyaki",name:"Ayam Teriyaki Rumahan",category:"Lauk",time:25,difficulty:"Mudah",portions:2,featured:20,image:"ayam-teriyaki.jpg",description:"Ayam tumis dengan saus manis gurih, cocok disajikan bersama nasi hangat dan sayuran segar.",ingredients:[["ayam fillet, potong",250,"g"],["bawang putih, cincang",2,"siung"],["bawang bombai, iris",0.5,"buah"],["kecap manis",2,"sdm"],["saus tiram",1,"sdm"],["madu atau gula",1,"sdt"],["air",80,"ml"],["minyak",1,"sdm"]],steps:["Campur ayam dengan kecap manis dan saus tiram, diamkan 10 menit jika ada waktu.","Panaskan minyak, tumis bawang putih dan bawang bombai hingga harum.","Masukkan ayam beserta bumbunya, masak sampai permukaannya berubah warna.","Tambahkan air dan madu atau gula. Masak dengan api sedang sampai ayam matang dan saus mengental.","Cicipi, sesuaikan rasa, lalu sajikan dengan nasi dan sayuran."]},
 {id:"seblak-komplet",name:"Seblak Komplet Rumahan",category:"Makanan utama",time:25,difficulty:"Sedang",portions:2,featured:21,image:"seblak-komplet.jpg",description:"Seblak kuah pedas dengan kerupuk, telur, sosis, dan sayuran. Tingkat pedas bisa disesuaikan dengan selera.",ingredients:[["kerupuk mentah",100,"g"],["telur",1,"butir"],["sosis, iris",2,"buah"],["sawi atau kol",100,"g"],["bawang putih",2,"siung"],["kencur",1,"ruas kecil"],["cabai",2,"buah"],["air atau kaldu",500,"ml"],["garam dan gula",1,"secukupnya"]],steps:["Rendam kerupuk dengan air hangat sampai agak lentur, lalu tiriskan.","Haluskan bawang putih, kencur, dan cabai sesuai tingkat pedas yang diinginkan.","Tumis bumbu halus hingga harum, lalu masukkan sosis dan telur. Orak-arik telur hingga matang.","Tuang air atau kaldu. Setelah mendidih, masukkan kerupuk dan sayuran.","Masak sampai kerupuk lunak. Bumbui dengan garam dan sedikit gula, lalu sajikan panas."]},
 {id:"roti-pisang-cokelat",name:"Roti Panggang Pisang Cokelat",category:"Camilan",time:10,difficulty:"Mudah",portions:2,featured:22,image:"roti-pisang-cokelat.jpg",description:"Camilan manis praktis dari roti, pisang, dan cokelat. Bisa dibuat menggunakan teflon tanpa oven.",ingredients:[["roti tawar",4,"lembar"],["pisang matang",2,"buah"],["meses atau cokelat cincang",3,"sdm"],["margarin",1,"sdm"],["keju parut (opsional)",2,"sdm"]],steps:["Iris pisang tipis-tipis.","Olesi satu sisi roti dengan sedikit margarin, lalu letakkan pisang dan cokelat di atasnya.","Tutup dengan roti lain. Tekan perlahan agar isian tidak mudah keluar.","Panggang di teflon dengan api kecil selama 2–3 menit per sisi sampai keemasan.","Potong dan sajikan hangat. Tambahkan keju parut jika suka."]},
 {id:"sup-bakso",name:"Sup Bakso Sayuran",category:"Makanan utama",time:25,difficulty:"Mudah",portions:3,featured:23,image:"sup-bakso.jpg",description:"Sup bening hangat dengan bakso, wortel, dan sayuran. Pilihan sederhana untuk menu keluarga.",ingredients:[["bakso sapi",12,"butir"],["wortel, iris",1,"buah"],["kentang, potong dadu",1,"buah"],["kol atau sawi",100,"g"],["bawang putih, cincang",2,"siung"],["daun bawang",1,"batang"],["air atau kaldu",800,"ml"],["garam dan lada",1,"secukupnya"]],steps:["Didihkan air atau kaldu di dalam panci.","Tumis bawang putih sebentar hingga harum, lalu masukkan ke dalam kuah.","Tambahkan wortel dan kentang. Masak sampai mulai empuk.","Masukkan bakso dan kol atau sawi. Rebus sampai sayuran matang dan bakso panas merata.","Bumbui dengan garam dan lada. Taburi daun bawang, lalu sajikan hangat."]},
 {id:"mie-goreng-jawa",name:"Mie Goreng Jawa Praktis",category:"Makanan utama",time:20,difficulty:"Mudah",portions:2,featured:24,image:"mie-goreng-jawa.jpg",description:"Mie goreng rumahan dengan telur, sayuran, dan kecap. Bahan fleksibel mengikuti isi kulkas.",ingredients:[["mie telur",2,"porsi"],["telur",1,"butir"],["kol, iris",80,"g"],["wortel, iris tipis",0.5,"buah"],["bawang putih",2,"siung"],["kecap manis",2,"sdm"],["saus tiram (opsional)",1,"sdm"],["minyak",1,"sdm"],["garam dan lada",1,"secukupnya"]],steps:["Rebus mie sesuai petunjuk kemasan, tiriskan, lalu aduk dengan sedikit minyak agar tidak lengket.","Panaskan minyak dan tumis bawang putih hingga harum.","Masukkan telur, orak-arik hingga matang, lalu tambahkan wortel dan kol.","Masukkan mie, kecap manis, saus tiram, garam, dan lada.","Aduk rata dengan api sedang sampai panas merata. Cicipi dan sajikan."]},
];

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let activeCategory = "Semua";
let searchTerm = "";
let sortMode = "featured";
let currentRecipe = null;
let servings = 2;
let toastTimer;
// Resep buatan pengunjung tersimpan pada browser/perangkat yang digunakan.
const USER_RECIPES_KEY = "dapurRasaUserRecipesV1";
function loadUserRecipes(){try{return JSON.parse(localStorage.getItem(USER_RECIPES_KEY)||"[]");}catch(e){return [];}}
function persistUserRecipes(items){localStorage.setItem(USER_RECIPES_KEY,JSON.stringify(items));}
recipes.push(...loadUserRecipes());
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem("dapurRasaFavorites") || "[]")); } catch(e) {}

function escapeHTML(value){return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function saveFavorites(){try{localStorage.setItem("dapurRasaFavorites",JSON.stringify([...favorites]));}catch(e){}}
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300);}
function visibleRecipes(){
 let list=recipes.filter(r=>{
  const matchesCategory=activeCategory==="Semua"||r.category===activeCategory;
  const haystack=(r.name+" "+r.category+" "+r.description+" "+r.ingredients.map(i=>i[0]).join(" ")).toLowerCase();
  return matchesCategory&&haystack.includes(searchTerm.toLowerCase());
 });
 if(sortMode==="az") list.sort((a,b)=>a.name.localeCompare(b.name,"id"));
 else if(sortMode==="time") list.sort((a,b)=>a.time-b.time);
 else list.sort((a,b)=>a.featured-b.featured);
 return list;
}
function cardHTML(r){
 return `<article class="recipe-card" tabindex="0" role="button" data-open-recipe="${r.id}" data-user-added="${r.userAdded?"true":"false"}" aria-label="Buka resep ${escapeHTML(r.name)}">
  <div class="card-image"><img src="${r.image}" alt="${escapeHTML(r.name)}" loading="lazy"><span class="card-category">${escapeHTML(r.category)}</span><button class="heart-button ${favorites.has(r.id)?"saved":""}" data-favorite="${r.id}" aria-label="${favorites.has(r.id)?"Hapus dari":"Simpan ke"} favorit" aria-pressed="${favorites.has(r.id)}">${favorites.has(r.id)?"♥":"♡"}</button></div>
  <div class="card-info"><div class="card-overline"><span>RESEP ${String(r.featured).padStart(2,"0")}</span><span>${r.difficulty.toUpperCase()}</span></div><h3>${escapeHTML(r.name)}</h3><p>${escapeHTML(r.description)}</p><div class="card-bottom"><span>◷ ${r.time} menit · ${r.portions} porsi</span><span class="card-arrow">↗</span></div></div>
 </article>`;
}
function renderRecipes(){
 const list=visibleRecipes();
 $("#recipe-grid").innerHTML=list.map(cardHTML).join("");
 $("#result-count").textContent=`${list.length} resep ${list.length===1?"ditemukan":"ditemukan"}`;
 $("#empty-state").hidden=list.length!==0;
 $("#recipe-grid").hidden=list.length===0;
 $("#fav-count").textContent=favorites.size;
 renderFavorites();
}
function renderFavorites(){
 const list=recipes.filter(r=>favorites.has(r.id));
 $("#favorites-intro").textContent=list.length?`${list.length} resep sudah kamu simpan. Siap dibuka lagi kapan saja.`:"Tekan ikon hati pada resep untuk menyimpannya di sini.";
 $("#favorite-strip").innerHTML=list.length?list.map(r=>`<article class="favorite-mini" data-open-recipe="${r.id}" tabindex="0" role="button"><img src="${r.image}" alt="" loading="lazy"><div><strong>${escapeHTML(r.name)}</strong><span>${r.time} menit · ${escapeHTML(r.category)}</span></div></article>`).join(""):`<div class="favorite-empty">♡ <span>Resep yang kamu simpan akan muncul di sini.</span></div>`;
}
function toggleFavorite(id){
 if(favorites.has(id)){favorites.delete(id);showToast("Resep dihapus dari favorit.");}
 else{favorites.add(id);showToast("Resep tersimpan di favorit.");}
 saveFavorites();renderRecipes();
 if(currentRecipe&&currentRecipe.id===id)updateModalFavorite();
}
function formatAmount(amount, unit, factor){
 if(unit==="secukupnya"||unit==="sejumput") return unit;
 const value=amount*factor;
 const rounded=Math.round(value*100)/100;
 return `${Number.isInteger(rounded)?rounded:rounded.toLocaleString("id-ID",{maximumFractionDigits:2})} ${unit}`;
}
function openRecipe(id){
 const r=recipes.find(item=>item.id===id);if(!r)return;
 currentRecipe=r;servings=r.portions;
 $("#modal-image").src=r.image;$("#modal-image").alt=r.name;
 $("#modal-category").textContent=r.category.toUpperCase()+" · RESEP "+String(r.featured).padStart(2,"0");
 $("#modal-title").textContent=r.name;$("#modal-description").textContent=r.description;
 $("#modal-time").textContent=`◷ ${r.time} menit`;$("#modal-difficulty").textContent=`● ${r.difficulty}`;$("#modal-portions").textContent=`↗ ${r.portions} porsi`;
 renderIngredients();$("#modal-steps").innerHTML=r.steps.map(step=>`<li>${escapeHTML(step)}</li>`).join("");
 updateModalFavorite();$("#copy-feedback").textContent="";
 $("#recipe-modal").hidden=false;document.body.style.overflow="hidden";$("#modal-close").focus();
}
function renderIngredients(){
 if(!currentRecipe)return;
 const factor=servings/currentRecipe.portions;
 $("#serving-count").textContent=servings;
 $("#ingredient-count").textContent=`(${currentRecipe.ingredients.length})`;
 $("#modal-ingredients").innerHTML=currentRecipe.ingredients.map((item,i)=>`<label class="ingredient-item"><input type="checkbox"><span>${escapeHTML(currentRecipe.userAdded?item[0]:formatAmount(item[1],item[2],factor)+" "+item[0])}</span></label>`).join("");
 $("#modal-portions").textContent=`↗ ${servings} porsi`;
}
function updateModalFavorite(){
 if(!currentRecipe)return;
 const saved=favorites.has(currentRecipe.id);
 $("#modal-favorite").textContent=saved?"♥ Tersimpan":"♡ Simpan";
 $("#modal-favorite").style.color=saved?"var(--orange)":"";
}
function closeRecipe(){$("#recipe-modal").hidden=true;document.body.style.overflow="";currentRecipe=null;}
function recipeText(){
 if(!currentRecipe)return "";
 const factor=servings/currentRecipe.portions;
 return `${currentRecipe.name}\n${currentRecipe.description}\nPorsi: ${servings} | Waktu: ${currentRecipe.time} menit\n\nBAHAN-BAHAN\n${currentRecipe.ingredients.map(i=>"- "+(currentRecipe.userAdded?i[0]:formatAmount(i[1],i[2],factor)+" "+i[0])).join("\n")}\n\nLANGKAH MEMASAK\n${currentRecipe.steps.map((s,i)=>(i+1)+". "+s).join("\n")}`;
}
$("#recipe-grid").addEventListener("click",e=>{
 const fav=e.target.closest("[data-favorite]");
 if(fav){e.stopPropagation();toggleFavorite(fav.dataset.favorite);return;}
 const card=e.target.closest("[data-open-recipe]");if(card)openRecipe(card.dataset.openRecipe);
});
$("#recipe-grid").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".recipe-card")){e.preventDefault();openRecipe(e.target.dataset.openRecipe);}});
$("#favorite-strip").addEventListener("click",e=>{const card=e.target.closest("[data-open-recipe]");if(card)openRecipe(card.dataset.openRecipe);});
$("#favorite-strip").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open-recipe]"))openRecipe(e.target.dataset.openRecipe);});
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter").forEach(b=>b.classList.toggle("active",b===btn));activeCategory=btn.dataset.category;renderRecipes();}));
$("#search-input").addEventListener("input",e=>{searchTerm=e.target.value.trim();renderRecipes();});
$("#sort-select").addEventListener("change",e=>{sortMode=e.target.value;renderRecipes();});
$("#reset-search").addEventListener("click",()=>{$("#search-input").value="";searchTerm="";activeCategory="Semua";$$(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category==="Semua"));renderRecipes();});
$("#modal-close").addEventListener("click",closeRecipe);
$("#recipe-modal").addEventListener("click",e=>{if(e.target===$("#recipe-modal"))closeRecipe();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#recipe-modal").hidden)closeRecipe();});
$("#serving-minus").addEventListener("click",()=>{if(servings>1){servings--;renderIngredients();}});
$("#serving-plus").addEventListener("click",()=>{if(servings<20){servings++;renderIngredients();}});
$("#modal-favorite").addEventListener("click",()=>{if(currentRecipe)toggleFavorite(currentRecipe.id);});
$("#print-recipe").addEventListener("click",()=>window.print());
$("#copy-ingredients").addEventListener("click",async()=>{
 if(!currentRecipe)return;
 const text=recipeText();
 try{await navigator.clipboard.writeText(text);$("#copy-feedback").textContent="Resep berhasil disalin.";}
 catch(e){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");$("#copy-feedback").textContent="Resep berhasil disalin.";}catch(err){$("#copy-feedback").textContent="Salin manual dari daftar bahan.";}ta.remove();}
});
$$("[data-open-recipe]").filter(el=>!el.closest("#recipe-grid")&&!el.closest("#favorite-strip")).forEach(el=>el.addEventListener("click",()=>openRecipe(el.dataset.openRecipe)));
$("#menu-toggle").addEventListener("click",()=>{const nav=$(".main-nav");const open=nav.classList.toggle("open");$("#menu-toggle").setAttribute("aria-expanded",String(open));$("#menu-toggle").textContent=open?"×":"☰";});
$$(".main-nav a").forEach(a=>a.addEventListener("click",()=>{$(".main-nav").classList.remove("open");$("#menu-toggle").setAttribute("aria-expanded","false");$("#menu-toggle").textContent="☰";}));

// Form resep pengunjung dan buku catatan resep.
const addRecipeForm=document.querySelector("#add-recipe-form");
if(addRecipeForm)addRecipeForm.addEventListener("submit",async e=>{
 e.preventDefault();
 const name=document.querySelector("#new-recipe-name").value.trim();
 const category=document.querySelector("#new-recipe-category").value;
 const time=Math.max(1,Number(document.querySelector("#new-recipe-time").value)||20);
 const portions=Math.max(1,Number(document.querySelector("#new-recipe-portions").value)||2);
 const description=document.querySelector("#new-recipe-description").value.trim();
 const ingredientsText=document.querySelector("#new-recipe-ingredients").value.trim();
 const stepsText=document.querySelector("#new-recipe-steps").value.trim();
 const file=document.querySelector("#new-recipe-image").files[0];
 if(!name||!ingredientsText||!stepsText){showToast("Lengkapi nama, bahan, dan langkah resep.");return;}
 if(file&&file.size>1800000){showToast("Ukuran gambar maksimal 1,8 MB agar penyimpanan browser tidak cepat penuh.");return;}
 let image="ayam-saus.jpg";
 if(file){image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}
 const ingredients=ingredientsText.split("\n").map(x=>x.trim()).filter(Boolean).map(line=>[line,1,"secukupnya"]);
 const steps=stepsText.split("\n").map(x=>x.trim()).filter(Boolean);
 const id="kiriman-"+Date.now();
 const item={id,name,category,time,difficulty:"Resep komunitas",portions,featured:recipes.length+1,image,description:description||"Resep yang dibagikan oleh pengunjung Dapur Rasa.",ingredients,steps,userAdded:true};
 const userRecipes=loadUserRecipes();userRecipes.unshift(item);
 try{persistUserRecipes(userRecipes);recipes.unshift(item);addRecipeForm.reset();renderRecipes();showToast("Resepmu berhasil ditambahkan ke daftar!");}
 catch(err){showToast("Penyimpanan penuh. Coba gambar yang lebih kecil.");}
});
const notebook=document.querySelector("#recipe-notebook");
const notebookStatus=document.querySelector("#notebook-status");
if(notebook){notebook.value=localStorage.getItem("dapurRasaNotebookV1")||"";document.querySelector("#save-notebook").addEventListener("click",()=>{localStorage.setItem("dapurRasaNotebookV1",notebook.value);notebookStatus.textContent="Catatan tersimpan di perangkat ini.";showToast("Catatan resep tersimpan.");});document.querySelector("#clear-notebook").addEventListener("click",()=>{notebook.value="";localStorage.removeItem("dapurRasaNotebookV1");notebookStatus.textContent="Catatan dihapus dari perangkat ini.";});}

renderRecipes();

// Dapur Lab: match ingredients with recipe tags and pick a surprise menu.
const pantryMap={ayam:["ayam-saus","soto-ayam","ayam-crispy","sup-ayam-krim"],telur:["kwetiau-goreng","nasi-goreng","mie-goreng-spesial","bakwan-jagung","pancake-pisang"],tempe:["tempe-kacang-panjang","tempe-mendoan"],nasi:["nasi-goreng"],mie:["kwetiau-goreng","mie-goreng-spesial"],sayur:["tempe-kacang-panjang","kwetiau-goreng","nasi-goreng","mie-goreng-spesial","soto-ayam","sup-ayam-krim"],keju:["mac-cheese"],cokelat:["cookies-cokelat","martabak-mini","bola-cokelat"],jagung:["bakwan-jagung"],jeruk:["es-jeruk"],stroberi:["susu-stroberi"],pisang:["pancake-pisang","roti-pisang-cokelat"]};
const pantryNames={ayam:"Ayam",telur:"Telur",tempe:"Tempe",nasi:"Nasi",mie:"Mie / kwetiau",sayur:"Sayuran",keju:"Keju / susu",cokelat:"Cokelat",jagung:"Jagung",jeruk:"Jeruk",stroberi:"Stroberi",pisang:"Pisang"};
const pantryOptions=document.querySelector("#pantry-options");
const pantryCount=document.querySelector("#pantry-count");
if(pantryOptions){pantryOptions.addEventListener("change",()=>{const n=pantryOptions.querySelectorAll("input:checked").length;pantryCount.textContent=`${n} bahan dipilih`;});}
const pantryFind=document.querySelector("#pantry-find");
if(pantryFind)pantryFind.addEventListener("click",()=>{
 const chosen=[...pantryOptions.querySelectorAll("input:checked")].map(el=>el.value);
 const out=document.querySelector("#pantry-results");
 if(!chosen.length){out.innerHTML='<span class="result-spark">✳</span><p>Pilih minimal satu bahan terlebih dahulu. Misalnya, pilih telur dan nasi untuk mencari ide nasi goreng.</p>';return;}
 const scores=recipes.map(r=>({r,score:chosen.reduce((sum,key)=>sum+((pantryMap[key]||[]).includes(r.id)?1:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.r.time-b.r.time);
 if(!scores.length){out.innerHTML='<span class="result-spark">✳</span><p>Belum ada resep yang cocok. Coba pilih bahan lain agar rekomendasinya lebih luas.</p>';return;}
 out.innerHTML=`<span class="result-spark">✳</span><p><strong>${scores.length} ide ditemukan</strong> dari ${chosen.map(k=>pantryNames[k]).join(", ")}. Prioritas ditentukan dari kecocokan bahan.</p>`+scores.slice(0,3).map(x=>`<button type="button" data-pantry-recipe="${x.r.id}">${escapeHTML(x.r.name)} · ${x.r.time} mnt ↗</button>`).join("");
});
const pantryResults=document.querySelector("#pantry-results");
if(pantryResults)pantryResults.addEventListener("click",e=>{const b=e.target.closest("[data-pantry-recipe]");if(b)openRecipe(b.dataset.pantryRecipe);});
const surpriseButton=document.querySelector("#surprise-recipe");
if(surpriseButton)surpriseButton.addEventListener("click",()=>{const options=recipes.filter(r=>r.id!==currentRecipe?.id);const pick=options[Math.floor(Math.random()*options.length)];showToast(`Menu kejutan: ${pick.name}`);openRecipe(pick.id);});
