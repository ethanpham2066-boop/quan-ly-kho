// ===== Cấu hình Supabase =====
var SUPABASE_URL="https://zlwrnmzsuhzqkosvcbvn.supabase.co";
var SUPABASE_KEY="sb_publishable_4K22xJP533GDo2aXiY7_VA_aQFqz2O-"; // Supabase > Project Settings > API Keys > Publishable key (sb_publishable_...)

function $(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(n){return Number(n).toLocaleString("vi-VN")}
var sb,items=[],log=[];

if(SUPABASE_KEY.indexOf("DÁN_")===0){$("cfg").hidden=false}
else{sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);start()}

async function start(){
  var r=await sb.auth.getSession();
  show(r.data.session);
  sb.auth.onAuthStateChange(function(_e,s){show(s)});
}
function show(s){
  $("auth").hidden=!!s;$("app").hidden=!s;
  if(s){$("who").textContent=s.user.email;reload()}
}
async function cred(fn){
  var e=$("em").value.trim(),p=$("pw").value;
  if(!e||p.length<6){$("am").textContent="Nhập email và mật khẩu từ 6 ký tự.";return}
  var r=await fn({email:e,password:p});
  $("am").textContent=r.error?("Lỗi: "+r.error.message):(r.data.session?"":"Đã tạo tài khoản. Kiểm tra email để xác nhận (nếu dự án bật xác nhận), rồi đăng nhập.");
}
$("login").onclick=function(){cred(function(c){return sb.auth.signInWithPassword(c)})};
$("signup").onclick=function(){cred(function(c){return sb.auth.signUp(c)})};
$("out").onclick=function(){sb.auth.signOut()};

async function reload(){
  var a=await sb.from("kho_items").select("*").order("created_at");
  var b=await sb.from("kho_log").select("*").order("created_at",{ascending:false}).limit(30);
  if(a.error||b.error){alert("Không tải được dữ liệu: "+(a.error||b.error).message);return}
  items=a.data;log=b.data;render();
}
function render(){
  var q=$("q").value.trim().toLowerCase(),f=$("f").value;
  var rows=items.filter(function(i){
    return (i.sku+" "+i.name+" "+i.pos).toLowerCase().indexOf(q)>-1&&(f!=="low"||i.qty<=i.min_qty)});
  $("tb").innerHTML=rows.map(function(i){
    var low=i.qty<=i.min_qty;
    return "<tr><td>"+esc(i.sku)+"</td><td>"+esc(i.name)+"</td><td>"+esc(i.pos)+"</td><td class='n'>"+fmt(i.qty)+"</td><td class='n'>"+fmt(i.min_qty)+"</td><td class='n'>"+fmt(i.price)+"</td>"+
    "<td><span class='tag "+(low?"low":"ok")+"'>"+(low?"Sắp hết":"Đủ hàng")+"</span></td>"+
    "<td><button class='mini' onclick='mv("+i.id+",1)'>Nhập</button> <button class='mini' onclick='mv("+i.id+",-1)'>Xuất</button> <button class='mini' onclick='del("+i.id+")'>Xóa</button></td></tr>"}).join("");
  $("ee").hidden=items.length>0;
  $("s1").textContent=fmt(items.length);
  $("s2").textContent=fmt(items.reduce(function(a,i){return a+i.qty},0));
  $("s3").textContent=fmt(items.reduce(function(a,i){return a+i.qty*Number(i.price)},0));
  $("s4").textContent=fmt(items.filter(function(i){return i.qty<=i.min_qty}).length);
  $("lg").innerHTML=log.map(function(l){
    return "<tr><td>"+esc(new Date(l.created_at).toLocaleString("vi-VN"))+"</td><td>"+esc(l.sku)+"</td><td class='"+(l.delta>0?"in":"out")+"'>"+(l.delta>0?"Nhập":"Xuất")+"</td><td class='n'>"+fmt(Math.abs(l.delta))+"</td><td class='n'>"+fmt(l.qty_after)+"</td></tr>"}).join("");
  $("le").hidden=log.length>0;
}
async function mv(id,dir){
  var it=items.find(function(i){return i.id===id});
  var n=parseInt(prompt((dir>0?"Nhập":"Xuất")+" bao nhiêu "+it.name+"?","1"),10);
  if(!n||n<1)return;
  if(dir<0&&n>it.qty){alert("Không đủ hàng. Trong kho chỉ còn "+fmt(it.qty)+".");return}
  var after=it.qty+dir*n;
  var u=await sb.from("kho_items").update({qty:after}).eq("id",id);
  if(u.error){alert("Lỗi: "+u.error.message);return}
  await sb.from("kho_log").insert({sku:it.sku,delta:dir*n,qty_after:after});
  reload();
}
async function del(id){
  var it=items.find(function(i){return i.id===id});
  if(!confirm("Xóa "+it.name+" khỏi kho?"))return;
  var r=await sb.from("kho_items").delete().eq("id",id);
  if(r.error)alert("Lỗi: "+r.error.message);else reload();
}
$("add").onclick=async function(){
  var sku=$("a-sku").value.trim(),name=$("a-name").value.trim();
  if(!sku||!name){alert("Nhập mã SKU và tên hàng.");return}
  var r=await sb.from("kho_items").insert({sku:sku,name:name,pos:$("a-pos").value.trim(),qty:+$("a-qty").value||0,min_qty:+$("a-min").value||0,price:+$("a-price").value||0});
  if(r.error){alert(r.error.code==="23505"?"Mã SKU này đã có trong kho.":"Lỗi: "+r.error.message);return}
  ["a-sku","a-name","a-pos","a-qty","a-min","a-price"].forEach(function(i){$(i).value=""});
  reload();
};
$("csv").onclick=function(){
  var h="Mã,Tên hàng,Vị trí,Tồn,Tối thiểu,Đơn giá\n";
  var b=items.map(function(i){return [i.sku,i.name,i.pos,i.qty,i.min_qty,i.price].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+h+b],{type:"text/csv"}));a.download="ton-kho.csv";a.click();
};
$("q").oninput=render;$("f").onchange=render;
