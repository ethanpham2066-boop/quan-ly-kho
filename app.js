function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(n){return Number(n).toLocaleString("vi-VN")}
function when(t){return new Date(t).toLocaleString("vi-VN")}
var ACT={create:"Thêm mới",in:"Nhập",out:"Xuất",edit:"Sửa",delete:"Xóa"};
var sb,user,mem=[],shop=null,isOwner=false,items=[],log=[],members=[],editId=null;

if(SUPABASE_KEY.indexOf("DÁN_")===0){$("cfg").hidden=false}
else{sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);start()}

async function start(){
  var r=await sb.auth.getSession();
  enter(r.data.session);
  sb.auth.onAuthStateChange(function(ev,s){if(ev==="SIGNED_IN"||ev==="SIGNED_OUT")enter(s)});
}
async function enter(s){
  user=s?s.user:null;
  $("auth").hidden=!!user;$("app").hidden=true;$("setup").hidden=true;
  if(user)await loadShops();
}
async function loadShops(){
  var r=await sb.from("kho_members").select("shop_id,role,kho_shops(name)").eq("user_id",user.id);
  if(r.error){alert("Không tải được danh sách kho: "+r.error.message);return}
  mem=r.data;
  if(!mem.length){$("setup").hidden=false;$("app").hidden=true;$("myem").textContent=user.email;return}
  $("setup").hidden=true;$("app").hidden=false;
  var saved="";try{saved=localStorage.getItem("kho-shop")||""}catch(e){}
  var cur=mem.find(function(m){return m.shop_id===saved})||mem[0];
  $("sh").innerHTML=mem.map(function(m){return "<option value='"+m.shop_id+"'>"+esc(m.kho_shops.name)+"</option>"}).join("");
  $("sh").value=cur.shop_id;$("sh").hidden=mem.length<2;
  pick(cur.shop_id);
}
function pick(id){
  shop=id;isOwner=mem.find(function(m){return m.shop_id===id}).role==="owner";
  try{localStorage.setItem("kho-shop",id)}catch(e){}
  $("who").textContent=user.email+(isOwner?" (chủ kho)":" (nhân viên)");
  $("addm").hidden=!isOwner;
  reload();
}
async function reload(){
  var a=await sb.from("kho_items").select("*").eq("shop_id",shop).order("created_at");
  var b=await sb.from("kho_log").select("*").eq("shop_id",shop).order("created_at",{ascending:false}).limit(50);
  var c=await sb.from("kho_members").select("*").eq("shop_id",shop).order("created_at");
  var er=a.error||b.error||c.error;
  if(er){alert("Không tải được dữ liệu: "+er.message);return}
  items=a.data;log=b.data;members=c.data;render();
}
function render(){
  var q=$("q").value.trim().toLowerCase(),f=$("f").value;
  var rows=items.filter(function(i){return (i.sku+" "+i.name+" "+i.pos).toLowerCase().indexOf(q)>-1&&(f!=="low"||i.qty<=i.min_qty)});
  $("tb").innerHTML=rows.map(function(i){
    var low=i.qty<=i.min_qty;
    return "<tr><td>"+esc(i.sku)+"</td><td>"+esc(i.name)+"</td><td>"+esc(i.pos)+"</td><td class='n'>"+fmt(i.qty)+"</td><td class='n'>"+fmt(i.min_qty)+"</td><td class='n'>"+fmt(i.price)+"</td>"+
    "<td><span class='tag "+(low?"low":"ok")+"'>"+(low?"Sắp hết":"Đủ hàng")+"</span></td>"+
    "<td class='who'>"+esc(i.updated_by_email||i.created_by_email)+"<br>"+when(i.updated_at)+"</td>"+
    "<td><button class='mini' onclick='mv("+i.id+",1)'>Nhập</button> <button class='mini' onclick='mv("+i.id+",-1)'>Xuất</button> <button class='mini' onclick='edit("+i.id+")'>Sửa</button>"+
    (isOwner?" <button class='mini' onclick='del("+i.id+")'>Xóa</button>":"")+"</td></tr>"}).join("");
  $("ee").hidden=items.length>0;
  $("s1").textContent=fmt(items.length);
  $("s2").textContent=fmt(items.reduce(function(a,i){return a+i.qty},0));
  $("s3").textContent=fmt(items.reduce(function(a,i){return a+i.qty*Number(i.price)},0));
  $("s4").textContent=fmt(items.filter(function(i){return i.qty<=i.min_qty}).length);
  $("lg").innerHTML=log.map(function(l){
    var cls=l.action==="in"||l.action==="create"?"in":(l.action==="edit"?"":"out");
    return "<tr><td>"+when(l.created_at)+"</td><td>"+esc(l.actor_email)+"</td><td>"+esc(l.sku)+"</td><td class='"+cls+"'>"+ACT[l.action]+"</td><td class='n'>"+(l.delta?fmt(Math.abs(l.delta)):"")+"</td><td class='n'>"+fmt(l.qty_after)+"</td><td>"+esc(l.note)+"</td></tr>"}).join("");
  $("le").hidden=log.length>0;
  $("mb").innerHTML=members.map(function(m){
    return "<tr><td>"+esc(m.email)+"</td><td>"+(m.role==="owner"?"Chủ kho":"Nhân viên")+"</td><td>"+
    (isOwner&&m.role==="staff"?"<button class='mini' onclick='rmm(\""+m.user_id+"\")'>Gỡ</button>":"")+"</td></tr>"}).join("");
}
function fail(r){if(r.error){alert("Lỗi: "+r.error.message);return true}return false}

async function cred(fn){
  var e=$("em").value.trim(),p=$("pw").value;
  if(!e||p.length<6){$("am").textContent="Nhập email và mật khẩu từ 6 ký tự.";return}
  var r=await fn({email:e,password:p});
  $("am").textContent=r.error?("Lỗi: "+r.error.message):(r.data.session?"":"Đã tạo tài khoản. Nếu dự án bật xác nhận email thì kiểm tra mail rồi đăng nhập.");
}
$("login").onclick=function(){cred(function(c){return sb.auth.signInWithPassword(c)})};
$("signup").onclick=function(){cred(function(c){return sb.auth.signUp(c)})};
document.querySelectorAll(".lo").forEach(function(b){b.onclick=function(){sb.auth.signOut()}});
$("sh").onchange=function(){pick(this.value)};
$("rl").onclick=loadShops;
$("mk").onclick=async function(){
  var r=await sb.rpc("kho_create_shop",{p_name:$("sn").value});
  if(!fail(r)){$("sn").value="";loadShops()}
};

$("add").onclick=async function(){
  var sku=$("a-sku").value.trim(),name=$("a-name").value.trim();
  if(!sku||!name){alert("Nhập mã SKU và tên hàng.");return}
  var r=await sb.from("kho_items").insert({shop_id:shop,sku:sku,name:name,pos:$("a-pos").value.trim(),qty:+$("a-qty").value||0,min_qty:+$("a-min").value||0,price:+$("a-price").value||0});
  if(r.error){alert(r.error.code==="23505"?"Mã SKU này đã có trong kho.":"Lỗi: "+r.error.message);return}
  ["a-sku","a-name","a-pos","a-qty","a-min","a-price"].forEach(function(i){$(i).value=""});
  reload();
};
function byId(id){return items.find(function(i){return i.id===id})}
async function mv(id,dir){
  var it=byId(id),n=parseInt(prompt((dir>0?"Nhập":"Xuất")+" bao nhiêu "+it.name+"?","1"),10);
  if(!n||n<1)return;
  if(dir<0&&n>it.qty){alert("Không đủ hàng. Trong kho chỉ còn "+fmt(it.qty)+".");return}
  if(!fail(await sb.from("kho_items").update({qty:it.qty+dir*n}).eq("id",id)))reload();
}
function edit(id){
  var it=byId(id);editId=id;
  $("ed-t").textContent="Sửa "+it.sku;
  $("e-name").value=it.name;$("e-pos").value=it.pos;$("e-qty").value=it.qty;$("e-min").value=it.min_qty;$("e-price").value=it.price;
  $("ed").showModal();
}
$("ed").onclose=async function(){
  if($("ed").returnValue!=="ok"||editId==null)return;
  var r=await sb.from("kho_items").update({name:$("e-name").value.trim(),pos:$("e-pos").value.trim(),qty:+$("e-qty").value,min_qty:+$("e-min").value,price:+$("e-price").value}).eq("id",editId);
  editId=null;if(!fail(r))reload();
};
async function del(id){
  if(!confirm("Xóa "+byId(id).name+" khỏi kho?"))return;
  if(!fail(await sb.from("kho_items").delete().eq("id",id)))reload();
}
$("m-add").onclick=async function(){
  var e=$("m-em").value.trim();if(!e)return;
  if(!fail(await sb.rpc("kho_add_member",{p_shop:shop,p_email:e}))){$("m-em").value="";reload()}
};
async function rmm(uid){
  if(!confirm("Gỡ nhân viên này khỏi kho?"))return;
  if(!fail(await sb.from("kho_members").delete().eq("shop_id",shop).eq("user_id",uid)))reload();
};
$("csv").onclick=function(){
  var h="Mã,Tên hàng,Vị trí,Tồn,Tối thiểu,Đơn giá,Sửa lần cuối bởi\n";
  var b=items.map(function(i){return [i.sku,i.name,i.pos,i.qty,i.min_qty,i.price,i.updated_by_email].map(function(v){return '"'+String(v==null?"":v).replace(/"/g,'""')+'"'}).join(",")}).join("\n");
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+h+b],{type:"text/csv"}));a.download="ton-kho.csv";a.click();
};
$("q").oninput=render;$("f").onchange=render;