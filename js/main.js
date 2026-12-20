(function(){
"use strict";
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(a.dataset.pesan||"Halo Tiba-Tiba Sah",a.dataset.ref);a.target="_blank";a.rel="noopener"});
var und=document.getElementById("undangan"),buka=document.getElementById("undBuka"),isi=document.getElementById("undIsi"),layar=document.getElementById("hpLayar");
var kurangiGerak=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(buka)buka.addEventListener("click",function(){
  isi.hidden=false;buka.hidden=true;
  layar.scrollBy({top:layar.clientHeight*0.92,behavior:kurangiGerak?"auto":"smooth"});
});
/* Contoh hidup: tiap chip memuat tema unggulan nyata dari katalog.
   Sampul dipotong dari area foto preview tema itu sendiri. */
var CONTOH={
  floral:{img:"floral-7",sampul:"sampul-floral",galeri:["floral-8","floral-9","floral-6","floral-5"]},
  minimalist:{img:"minimalist-6",sampul:"sampul-minimalist",galeri:["minimalist-7","minimalist-8","minimalist-5","minimalist-4"]},
  islamic:{img:"islamic-2",sampul:"sampul-islamic",galeri:["islamic-1","elegant-2","elegant-1","luxury-1"]},
  traditional:{img:"jawa",sampul:"sampul-jawa",galeri:["bali","sunda","jawa-barat","sumatera-barat"]}
};
function temaDariImg(img){for(var i=0;i<TT_THEMES.length;i++)if(TT_THEMES[i].img===img)return TT_THEMES[i];return null}
function rupiahContoh(n){return "Rp"+Math.round(n/1000)+" ribu"}
var fotoSampul=document.getElementById("undSampulFoto"),galeri=document.getElementById("undGaleri");
function pasangContoh(kunci){
  var c=CONTOH[kunci],t=temaDariImg(c.img);if(!c||!t)return;
  und.dataset.tema=kunci;
  var sumber=TT_CONFIG.imgLocal+c.sampul+".webp";
  if(fotoSampul.getAttribute("src")!==sumber){
    if(kurangiGerak){fotoSampul.src=sumber}
    else{
      fotoSampul.classList.add("ganti");
      var pra=new Image();
      pra.onload=function(){fotoSampul.src=sumber;fotoSampul.classList.remove("ganti")};
      pra.onerror=function(){fotoSampul.src=sumber;fotoSampul.classList.remove("ganti")};
      pra.src=sumber;
    }
  }
  fotoSampul.alt="Sampul contoh undangan tema "+t.name;
  galeri.innerHTML=c.galeri.map(function(g){
    var gt=temaDariImg(g);
    return '<img loading="lazy" alt="Galeri contoh tema '+(gt?gt.name:g)+'" src="'+TT_CONFIG.imgLocal+g+'.webp" onerror="this.onerror=function(){this.onerror=null;this.src=\'assets/images/tema/placeholder.webp\'};this.src=\''+TT_CONFIG.imgBase+g+'.jpg\'">';
  }).join("");
  document.getElementById("temaContohNama").textContent="Tema "+t.name+" · "+rupiahContoh(t.price)+(t.premium?" · Premium":" · Basic");
  var pesan=document.getElementById("temaContohPesan");
  pesan.href=waLink("Halo Tiba-Tiba Sah, saya ingin pesan undangan tema "+t.name+" ("+rupiahContoh(t.price)+") seperti contoh di halaman.","contoh-"+t.demo);
}
document.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){
  document.querySelectorAll(".chip").forEach(function(x){x.classList.remove("aktif");x.setAttribute("aria-pressed","false")});
  c.classList.add("aktif");c.setAttribute("aria-pressed","true");
  pasangContoh(c.dataset.tema);
})});
pasangContoh("floral");
/* Hitung mundur hidup ke akad contoh: Sabtu, 13 Februari 2027 08.00 WIB. */
var tujuan=new Date("2027-02-13T08:00:00+07:00").getTime();
function dua(n){return (n<10?"0":"")+n}
function perbaruiHitung(){
  var sisa=Math.max(0,tujuan-Date.now()),detik=Math.floor(sisa/1000);
  document.getElementById("hitungHari").textContent=Math.floor(detik/86400);
  document.getElementById("hitungJam").textContent=dua(Math.floor(detik%86400/3600));
  document.getElementById("hitungMenit").textContent=dua(Math.floor(detik%3600/60));
  document.getElementById("hitungDetik").textContent=dua(detik%60);
}
perbaruiHitung();setInterval(perbaruiHitung,1000);
/* Amplop & RSVP contoh: interaktif di tempat, tanpa mengirim data ke mana pun. */
var salin=document.getElementById("undSalin");
if(salin)salin.addEventListener("click",function(){
  var status=document.getElementById("undSalinStatus");
  function selesai(){status.textContent="Nomor contoh tersalin. Di undangan asli, nomor rekening Anda yang tampil."}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText("2026").then(selesai,selesai)}else{selesai()}
});
var rsvp=document.getElementById("undRsvp");
if(rsvp)rsvp.addEventListener("submit",function(e){
  e.preventDefault();
  var data=new FormData(rsvp),nama=(data.get("nama")||"").toString().trim();
  document.getElementById("undRsvpStatus").textContent="Terima kasih"+(nama?", "+nama:"")+". Konfirmasi contoh tercatat: "+data.get("hadir")+". Di undangan asli, jawaban tamu masuk ke buku tamu Anda.";
});
function rupiah(n){return "Rp"+Math.round(n/1000)+" ribu"}
function kartu(t,unggulan){
  var d=document.createElement("article");d.className="kartu";
  var paketNama=t.game?"Paket Khusus Wedding Game":(t.premium?"Premium":"Basic");
  var pesan="Halo Tiba-Tiba Sah, saya ingin pesan undangan tema "+t.name+" ("+paketNama+", "+rupiah(t.price)+").";
  var nomor=String(TT_THEMES.indexOf(t)+1);while(nomor.length<3)nomor='0'+nomor;
  d.innerHTML='<span class="indeks" aria-label="Tema nomor '+nomor+' dari 112">'+nomor+'</span><img loading="lazy" alt="Preview tema '+t.name+'" src="'+TT_CONFIG.imgLocal+t.img+'.webp" onerror="this.onerror=function(){this.onerror=null;this.src=\'assets/images/tema/placeholder.webp\'};this.src=\''+TT_CONFIG.imgBase+t.img+'.jpg\'">'
    +'<div class="kartu-isi"><span class="badge'+(t.game?" badge-game":(t.premium?" badge-premium":" badge-basic"))+'">'+(unggulan?"Unggulan · ":"")+(t.game?"Paket Khusus":(t.premium?"Premium":"Basic"))+"</span>"
    +"<h3>"+t.name+"</h3><p class=\"harga-tema\">"+rupiah(t.price)+" · "+paketNama+"</p>"
    +'<div class="kartu-aksi"><a href="'+TT_CONFIG.demoBase+t.demo+'" target="_blank" rel="noopener">Live Demo</a>'
    +'<a class="pesan" target="_blank" rel="noopener" href="'+waLink(pesan,"tema-"+t.demo)+'">Pesan tema ini</a></div></div>';
  return d;
}
/* Unggulan: 8 tema premium pertama dari kategori beragam.
   Urutan "paling laris" menunggu data penjualan pengguna. */
var unggulan=[],terpakai={};
TT_THEMES.filter(function(t){return t.premium&&!t.game}).forEach(function(t){
  if(unggulan.length<8&&!terpakai[t.cat]){unggulan.push(t);terpakai[t.cat]=1}
});
TT_THEMES.forEach(function(t){if(unggulan.length<8&&unggulan.indexOf(t)<0)unggulan.push(t)});
var gu=document.getElementById("gridUnggulan");
unggulan.forEach(function(t){gu.appendChild(kartu(t,true))});
var grid=document.getElementById("gridTema"),filter=document.getElementById("filterTema"),tampilSemua=false,kategori="semua",paket="semua";
function render(){
  grid.innerHTML="";
  var daftar=TT_THEMES.filter(function(t){return (kategori==="semua"||t.cat===kategori)&&(paket==="semua"||(paket==="game"?!!t.game:(paket==="premium"?(t.premium&&!t.game):!t.premium)))});
  var batas=tampilSemua?daftar.length:Math.min(12,daftar.length);
  for(var i=0;i<batas;i++)grid.appendChild(kartu(daftar[i],false));
  var tombol=document.getElementById("lihatSemua");
  tombol.textContent=tampilSemua?"Tampilkan lebih sedikit":"Lihat semua "+daftar.length+" tema";
  tombol.hidden=daftar.length<=12;
}
[{key:"semua",label:"Semua"}].concat(TT_CATEGORIES).forEach(function(c,i){
  var b=document.createElement("button");b.type="button";b.textContent=c.label;
  if(i===0)b.classList.add("aktif");
  b.addEventListener("click",function(){kategori=c.key;tampilSemua=false;
    filter.querySelectorAll("button").forEach(function(x){x.classList.remove("aktif")});b.classList.add("aktif");render()});
  filter.appendChild(b);
});
var tabPaket=document.getElementById("tabPaket");
[{key:"semua",label:"Semua · "+TT_THEMES.length+" tema"},
 {key:"basic",label:"Basic Rp80 ribu · "+TT_THEMES.filter(function(t){return !t.premium}).length+" tema"},
 {key:"premium",label:"Premium Rp120 ribu · "+TT_THEMES.filter(function(t){return t.premium&&!t.game}).length+" tema"},
 {key:"game",label:"Wedding Game Rp250 ribu · "+TT_THEMES.filter(function(t){return t.game}).length+" tema"}]
.forEach(function(c,i){
  var b=document.createElement("button");b.type="button";b.textContent=c.label;b.setAttribute("aria-pressed",i===0?"true":"false");
  if(i===0)b.classList.add("aktif");
  b.addEventListener("click",function(){paket=c.key;tampilSemua=false;
    tabPaket.querySelectorAll("button").forEach(function(x){x.classList.remove("aktif");x.setAttribute("aria-pressed","false")});
    b.classList.add("aktif");b.setAttribute("aria-pressed","true");render()});
  tabPaket.appendChild(b);
});
document.getElementById("lihatSemua").addEventListener("click",function(){tampilSemua=!tampilSemua;render()});
render();
})();
