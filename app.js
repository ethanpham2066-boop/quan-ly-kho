var LOGO="data:image/png;base64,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";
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
  var f=document.createElement("iframe"),old=document.title;
  f.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  document.body.appendChild(f);
  var w=f.contentWindow;
  w.document.open();
  w.document.write("<!DOCTYPE html><html lang='vi'><head><meta charset='utf-8'><title>"+esc(title)+"</title><style>body{font:14px/1.5 Arial,sans-serif;margin:32px;color:#000}h1{text-align:center;font-size:20px;margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:14px 0}th,td{border:1px solid #000;padding:6px 8px}.r{text-align:right}.c{text-align:center}.sg{display:flex;justify-content:space-around;margin-top:40px;text-align:center}.sg div{width:30%}</style></head><body><div class='c'><img src='"+LOGO+"' style='height:80px'></div>"+body+"</body></html>");
  w.document.close();
  var done=function(){document.title=old;if(f.parentNode)f.remove()};
  w.onafterprint=done;
  document.title=title;
  setTimeout(function(){w.focus();w.print();setTimeout(done,60000)},300);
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
var SENDER="Thuận Phát";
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

document.querySelectorAll(".logo").forEach(function(i){i.src=LOGO});
