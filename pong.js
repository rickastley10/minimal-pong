b={x:300,y:200,v:3,w:2},p={y:170},k={}
setInterval(()=>{
p.y+=k.ArrowUp?-4:k.ArrowDown?4:0
p.y=p.y<0?0:p.y>340?340:p.y
b.x+=b.v;b.y+=b.w
if(b.y<8||b.y>392)b.w=-b.w
if(b.x<8){b.v=-b.v;b.x=9}
if(b.x>572&&b.y>p.y-8&&b.y<p.y+68){b.v=-b.v;b.x=571}
if(b.x>600){b.x=300;b.y=200;b.v=-3;b.w=-2}
document.body.innerHTML=`<svg width=600 height=400 style=background:#000><rect x=580 y=${p.y} width=10 height=60 fill=#fff></rect><circle cx=${b.x} cy=${b.y} r=8 fill=#fff>`
},16)
onkeydown=e=>k[e.key]=1
onkeyup=e=>k[e.key]=0
