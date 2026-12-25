/* HER GÜN SADECE BU DOSYA DEĞİŞİR.
   Yeni gün açmak için listeye bir blok ekle. Listede olmayan günler kilitli görünür.
   gun: 0 = Başlangıç kutusu, 1-75 = günler
   link boş ("") bırakılırsa o satır "Yakında" olarak görünür.
   Instagram'da paylaşılacak adres: hasibezaferr.github.io/#gun-1  (Başlangıç: /#baslangic) */
const GUNLER = [
  {
    gun: 0,
    baslik: "75 Hard Challenge başlıyor",
    metin: "Başlamak için ihtiyacın olan linkler burada.",
    linkler: [
      { yazi: "75 Hard Challenge", alt: "Challenge sayfasını aç", link: "https://www.canva.com/p/hasibezafer/collections/AYyicObjYQQuQRq7mVrIsA" },
      { yazi: "Canva profilim", alt: "Bütün tasarımlarım", link: "https://www.canva.com/p/hasibezafer/" }
    ]
  }
];
