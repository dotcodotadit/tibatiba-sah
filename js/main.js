(function(){
"use strict";
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(a.dataset.pesan||"Halo Tiba-Tiba Sah",a.dataset.ref);a.target="_blank";a.rel="noopener"});
var und=document.getElementById("undangan"),buka=document.getElementById("undBuka"),isi=document.getElementById("undIsi"),layar=document.getElementById("hpLayar");
if(buka)buka.addEventListener("click",function(){isi.hidden=false;buka.hidden=true;layar.scrollBy({top:220,behavior:"smooth"})});
document.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){
  document.querySelectorAll(".chip").forEach(function(x){x.classList.remove("aktif")});c.classList.add("aktif");
  und.dataset.tema=c.dataset.tema;document.getElementById("undTema").textContent=c.dataset.nama;
})});
function rupiah(n){return "Rp"+Math.round(n/1000)+" ribu"}
function kartu(t,unggulan){
  var d=document.createElement("article");d.className="kartu";
  var pesan="Halo Tiba-Tiba Sah, saya ingin pesan undangan tema "+t.name+" ("+rupiah(t.price)+").";
  d.innerHTML='<img loading="lazy" alt="Preview tema '+t.name+'" src="'+TT_CONFIG.imgLocal+t.img+'.webp" onerror="this.onerror=null;this.src=\''+TT_CONFIG.imgBase+t.img+'.jpg\'">'
    +'<div class="kartu-isi">'+(unggulan?'<span class="badge">Unggulan</span>':"")
    +"<h3>"+t.name+"</h3><p class=\"harga-tema\">"+rupiah(t.price)+(t.premium?" · Premium":" · Basic")+"</p>"
    +'<div class="kartu-aksi"><a href="'+TT_CONFIG.demoBase+t.demo+'" target="_blank" rel="noopener">Live Demo</a>'
    +'<a class="pesan" target="_blank" rel="noopener" href="'+waLink(pesan,"tema-"+t.demo)+'">Pesan tema ini</a></div></div>';
  return d;
}
/* Unggulan: 8 tema premium pertama dari kategori beragam.
   Urutan "paling laris" menunggu data penjualan pengguna. */
var unggulan=[],terpakai={};
TT_THEMES.filter(function(t){return t.premium}).forEach(function(t){
  if(unggulan.length<8&&!terpakai[t.cat]){unggulan.push(t);terpakai[t.cat]=1}
});
TT_THEMES.forEach(function(t){if(unggulan.length<8&&unggulan.indexOf(t)<0)unggulan.push(t)});
var gu=document.getElementById("gridUnggulan");
unggulan.forEach(function(t){gu.appendChild(kartu(t,true))});
var grid=document.getElementById("gridTema"),filter=document.getElementById("filterTema"),tampilSemua=false,kategori="semua";
function render(){
  grid.innerHTML="";
  var daftar=TT_THEMES.filter(function(t){return kategori==="semua"||t.cat===kategori});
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
document.getElementById("lihatSemua").addEventListener("click",function(){tampilSemua=!tampilSemua;render()});
render();
})();
