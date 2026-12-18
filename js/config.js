/* Satu-satunya tempat konfigurasi kontak. Ganti nomor di sini saja. */
const TT_CONFIG={whatsapp:"6285602316285",instagram:"https://instagram.com/tibatiba.sah",imgLocal:"assets/images/tema/",imgBase:"https://sgp1.vultrobjects.com/production-invee/templates/",demoBase:"https://demo.invee.net/?template="};
function waLink(pesan,ref){return "https://wa.me/"+TT_CONFIG.whatsapp+"?text="+encodeURIComponent(pesan+(ref?"\n(ref: "+ref+")":""))}
