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
  vhReset();reload();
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
    return "<tr><td>"+when(l.created_at)+"</td><td>"+esc(l.actor_email)+"</td><td>"+esc(l.sku)+"</td><td class='"+cls+"'>"+ACT[l.action]+"</td><td class='n'>"+(l.delta?fmt(Math.abs(l.delta)):"")+"</td><td class='n'>"+fmt(l.qty_after)+"</td><td>"+esc(l.note)+"</td><td>"+((l.action==="in"||l.action==="out")?"<button class='mini' onclick='slip("+l.id+")'>In phiếu</button>":"")+"</td></tr>"}).join("");
  $("le").hidden=log.length>0;
  $("mb").innerHTML=members.map(function(m){
    return "<tr><td>"+esc(m.email)+"</td><td>"+(m.role==="owner"?"Chủ kho":"Nhân viên")+"</td><td>"+
    (isOwner&&m.role==="staff"?"<button class='mini' onclick='rmm(\""+m.user_id+"\")'>Gỡ</button>":"")+"</td></tr>"}).join("");
  vhSync();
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

// ===== In phiếu và báo cáo =====
function doc(title,body){
  var w=window.open("","_blank");
  if(!w){alert("Trình duyệt đang chặn cửa sổ in. Hãy cho phép pop-up cho trang này.");return}
  w.document.write("<!DOCTYPE html><html lang='vi'><head><meta charset='utf-8'><title>"+esc(title)+"</title><style>body{font:14px/1.5 Arial,sans-serif;margin:32px;color:#000}h1{text-align:center;font-size:20px;margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:14px 0}th,td{border:1px solid #000;padding:6px 8px}.r{text-align:right}.c{text-align:center}.sg{display:flex;justify-content:space-around;margin-top:40px;text-align:center}.sg div{width:30%}</style></head><body>"+body+"<script>window.onload=function(){window.print()}<\/script></body></html>");
  w.document.close();
}
function shopName(){return mem.find(function(m){return m.shop_id===shop}).kho_shops.name}
function slip(id){
  var l=log.find(function(x){return x.id===id}),it=items.find(function(i){return i.sku===l.sku});
  var isIn=l.action==="in",q=Math.abs(l.delta),pr=it?Number(it.price):0,nm=it?it.name:l.sku;
  var no=(isIn?"PN-":"PX-")+String(l.id).padStart(6,"0");
  doc(no,"<h1>PHIẾU "+(isIn?"NHẬP":"XUẤT")+" KHO</h1><div class='c'>Số phiếu: "+no+"</div><p>Kho: <b>"+esc(shopName())+"</b><br>Ngày: "+when(l.created_at)+"<br>Người lập phiếu: "+esc(l.actor_email)+"</p>"+
  "<table><tr><th>STT</th><th>Mã</th><th>Tên hàng</th><th>Số lượng</th><th>Đơn giá</th><th>Thành tiền</th></tr><tr><td class='c'>1</td><td>"+esc(l.sku)+"</td><td>"+esc(nm)+"</td><td class='r'>"+fmt(q)+"</td><td class='r'>"+fmt(pr)+"</td><td class='r'>"+fmt(q*pr)+"</td></tr><tr><th colspan='5' class='r'>Tổng cộng</th><th class='r'>"+fmt(q*pr)+"</th></tr></table>"+
  "<div class='sg'><div>Người lập phiếu<br><i>(ký, ghi rõ họ tên)</i></div><div>Người "+(isIn?"giao":"nhận")+" hàng<br><i>(ký, ghi rõ họ tên)</i></div><div>Chủ kho<br><i>(ký, ghi rõ họ tên)</i></div></div>");
}
function range(){
  var p=$("rp-p").value,n=new Date(),a,b,d0=new Date(n.getFullYear(),n.getMonth(),n.getDate());
  if(p==="week"){a=new Date(d0);a.setDate(d0.getDate()-((d0.getDay()+6)%7));b=new Date(a);b.setDate(a.getDate()+7)}
  else if(p==="month"){a=new Date(n.getFullYear(),n.getMonth(),1);b=new Date(n.getFullYear(),n.getMonth()+1,1)}
  else if(p==="lastmonth"){a=new Date(n.getFullYear(),n.getMonth()-1,1);b=new Date(n.getFullYear(),n.getMonth(),1)}
  else{if(!$("rp-from").value||!$("rp-to").value)return null;a=new Date($("rp-from").value+"T00:00:00");b=new Date($("rp-to").value+"T00:00:00");b.setDate(b.getDate()+1)}
  return[a,b];
}
var rep=null;
$("rp-p").onchange=function(){var c=this.value==="custom";$("rp-from").hidden=!c;$("rp-to").hidden=!c};
$("rp-go").onclick=async function(){
  var r=range();if(!r||r[1]<=r[0]){alert("Chọn khoảng ngày hợp lệ.");return}
  var rows=[],from=0;
  while(true){
    var x=await sb.from("kho_log").select("sku,delta,created_at").eq("shop_id",shop).gte("created_at",r[0].toISOString()).order("created_at").range(from,from+999);
    if(x.error){alert("Lỗi: "+x.error.message);return}
    rows=rows.concat(x.data);if(x.data.length<1000)break;from+=1000;
  }
  var m={};items.forEach(function(i){m[i.sku]={i:i,all:0,inn:0,out:0}});
  rows.forEach(function(l){var o=m[l.sku];if(!o)return;o.all+=l.delta;
    if(new Date(l.created_at)<r[1]){if(l.delta>0)o.inn+=l.delta;else o.out-=l.delta}});
  var last=new Date(r[1]);last.setDate(last.getDate()-1);
  rep={t:"Từ "+r[0].toLocaleDateString("vi-VN")+" đến "+last.toLocaleDateString("vi-VN"),
    rows:items.map(function(i){var o=m[i.sku],op=i.qty-o.all;return[i.sku,i.name,op,o.inn,o.out,op+o.inn-o.out]})};
  $("rp-t").textContent=rep.t;$("rp-h").hidden=false;$("rp-pr").hidden=false;
  $("rp-body").innerHTML=rep.rows.map(function(c){return"<tr><td>"+esc(c[0])+"</td><td>"+esc(c[1])+"</td><td class='n'>"+fmt(c[2])+"</td><td class='n in'>"+fmt(c[3])+"</td><td class='n out'>"+fmt(c[4])+"</td><td class='n'>"+fmt(c[5])+"</td></tr>"}).join("");
};
$("rp-pr").onclick=function(){
  if(!rep)return;
  doc("Báo cáo nhập xuất","<h1>BÁO CÁO NHẬP XUẤT TỒN</h1><div class='c'>"+rep.t+"</div><p>Kho: <b>"+esc(shopName())+"</b><br>Người lập: "+esc(user.email)+" - "+when(new Date())+"</p><table><tr><th>Mã</th><th>Tên hàng</th><th>Tồn đầu kỳ</th><th>Nhập</th><th>Xuất</th><th>Tồn cuối kỳ</th></tr>"+
  rep.rows.map(function(c){return"<tr><td>"+esc(c[0])+"</td><td>"+esc(c[1])+"</td><td class='r'>"+fmt(c[2])+"</td><td class='r'>"+fmt(c[3])+"</td><td class='r'>"+fmt(c[4])+"</td><td class='r'>"+fmt(c[5])+"</td></tr>"}).join("")+"</table><div class='sg'><div>Người lập<br><i>(ký, ghi rõ họ tên)</i></div><div>Chủ kho<br><i>(ký, ghi rõ họ tên)</i></div></div>");
};

// ===== Phiếu vận hàng =====
var SENDER="Shop Thuận Phát";
function vhReset(){$("vh-rows").innerHTML=""}
function vhSync(){
  $("vh-dl").innerHTML=members.map(function(m){return "<option value=\""+esc(m.email)+"\">"}).join("");
  if(!$("vh-rows").children.length&&items.length)vhAdd();
}
function vhAdd(){
  var d=document.createElement("div");d.className="row";d.style.marginBottom="6px";
  d.innerHTML="<select class='vs' style='flex:1 1 220px'>"+items.map(function(i){return "<option value=\""+esc(i.sku)+"\">"+esc(i.sku+" - "+i.name+" (tồn "+i.qty+")")+"</option>"}).join("")+"</select><input class='vq' type='number' min='1' placeholder='Số lượng' style='flex:0 1 110px'><input class='vp' type='number' min='0' placeholder='Đơn giá (đ)' style='flex:0 1 130px'><button class='mini' type='button'>Bỏ</button>";
  var sel=d.querySelector(".vs"),pr=d.querySelector(".vp");
  function setp(){var it=items.find(function(i){return i.sku===sel.value});pr.value=it?it.price:""}
  sel.onchange=setp;setp();
  d.querySelector("button").onclick=function(){d.remove()};
  $("vh-rows").appendChild(d);
}
$("vh-more").onclick=vhAdd;
$("vh-pr").onclick=async function(){
  var to=$("vh-to").value.trim(),addr=$("vh-addr").value.trim(),by=$("vh-by").value.trim(),note=$("vh-note").value.trim();
  if(!to){alert("Nhập bên nhận.");return}
  var lines=[],sum={},info={};
  items.forEach(function(i){info[i.sku]=i});
  $("vh-rows").querySelectorAll(".row").forEach(function(d){
    var sku=d.querySelector(".vs").value,q=parseInt(d.querySelector(".vq").value,10);
    if(sku&&q>0){lines.push({sku:sku,name:info[sku].name,q:q,p:parseFloat(d.querySelector(".vp").value)||0});sum[sku]=(sum[sku]||0)+q}});
  if(!lines.length){alert("Chọn ít nhất một mặt hàng và nhập số lượng.");return}
  if($("vh-dec").checked){
    for(var s in sum){if(sum[s]>info[s].qty){alert("Không đủ hàng "+info[s].name+". Trong kho chỉ còn "+fmt(info[s].qty)+".");return}}
    for(var s2 in sum){if(fail(await sb.from("kho_items").update({qty:info[s2].qty-sum[s2]}).eq("id",info[s2].id)))return}
    reload();
  }
  var d=new Date(),z=function(n){return String(n).padStart(2,"0")};
  var no="VH-"+String(d.getFullYear()).slice(2)+z(d.getMonth()+1)+z(d.getDate())+z(d.getHours())+z(d.getMinutes());
  doc(no,"<h1>PHIẾU VẬN HÀNG</h1><div class='c'>Số phiếu: "+no+"</div><p>Ngày lập: "+when(d)+"</p>"+
  "<p>Bên giao: <b>"+esc(SENDER)+"</b><br>Bên nhận: <b>"+esc(to)+"</b><br>Địa chỉ nhận: "+esc(addr)+"<br>Người vận chuyển: "+esc(by)+"</p>"+
  "<table><tr><th>STT</th><th>Mã</th><th>Tên hàng</th><th>Số lượng</th><th>Đơn giá</th><th>Thành tiền</th></tr>"+
  lines.map(function(l,k){return "<tr><td class='c'>"+(k+1)+"</td><td>"+esc(l.sku)+"</td><td>"+esc(l.name)+"</td><td class='r'>"+fmt(l.q)+"</td><td class='r'>"+fmt(l.p)+"</td><td class='r'>"+fmt(l.q*l.p)+"</td></tr>"}).join("")+"<tr><th colspan='5' class='r'>Tổng cộng</th><th class='r'>"+fmt(lines.reduce(function(t,l){return t+l.q*l.p},0))+"</th></tr></table>"+
  (note?"<p>Ghi chú: "+esc(note)+"</p>":"")+
  "<div class='sg'><div>Người lập phiếu<br><i>(ký, ghi rõ họ tên)</i></div><div>Người vận chuyển<br><i>(ký, ghi rõ họ tên)</i></div><div>Người nhận hàng<br><i>(ký, ghi rõ họ tên)</i></div></div>");
};
