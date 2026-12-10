// Orthographic atlas illustration centred on East and Southeast Asia.
function drawAtlas(canvas) {
  const ctx = canvas.getContext('2d');
  const {width:w,height:h}=canvas.getBoundingClientRect();
  const dpr=Math.min(devicePixelRatio,2);
  canvas.width=w*dpr; canvas.height=h*dpr; ctx.scale(dpr,dpr);
  const r=Math.min(h*.52,w*.235), cx=w*.81, cy=h*.54, rad=Math.PI/180;
  const land=[
    [[37,68],[70,76],[110,74],[145,72],[178,66],[162,58],[156,51],[152,59],[141,54],[135,46],[130,42],[129,35],[126,34],[125,39],[121,40],[122,36],[119,35],[122,31],[120,26],[114,22],[109,21],[107,16],[109,11],[105,9],[100,14],[101,5],[104,1],[100,4],[96,15],[92,22],[88,22],[81,16],[78,8],[72,18],[68,24],[50,26],[38,40]],
    [[130,32],[134,34],[137,36],[140,40],[142,40],[141,37],[138,34],[133,33]],[[140,42],[142,46],[146,44],[144,42]],[[120,22],[122,25],[122,23]],[[120,18.7],[122,18.5],[122.5,16],[121.6,14.2],[123,13],[121,13.8],[120,15]],[[119,11],[117,8],[118,10]],[[122,12],[125,12.7],[126,10],[123,9]],[[122,7],[125,9.7],[126.6,7.5],[125.5,5.5],[123,7.5]],[[109,2],[114,5],[117,7],[119,4],[117,-2],[115,-4],[110,-3]],[[95,6],[101,2],[106,-6],[101,-3]],[[106,-6],[114,-8],[115,-9],[107,-8]],[[119,-9],[123,-8],[125,-9]],[[131,-2],[135,-3],[140,-2],[150,-6],[151,-10],[143,-8],[138,-6]],[[114,-22],[122,-17],[129,-15],[131,-12],[136,-12],[138,-17],[142,-11],[146,-19],[153,-28],[150,-37],[145,-39],[138,-35],[131,-32],[124,-34],[115,-35]]];
  function project(lon,lat){const a=(lon-119)*rad,b=lat*rad,t=18*rad;return [cx+r*Math.cos(b)*Math.sin(a),cy-r*(Math.cos(t)*Math.sin(b)-Math.sin(t)*Math.cos(b)*Math.cos(a)),Math.sin(t)*Math.sin(b)+Math.cos(t)*Math.cos(b)*Math.cos(a)]}
  function line(points){ctx.beginPath();let pen=false;for(const [lon,lat] of points){const [x,y,z]=project(lon,lat);if(z<0){pen=false;continue}if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y);pen=true}ctx.stroke()}
  ctx.fillStyle='#809383';for(let x=12;x<w;x+=18)for(let y=12;y<h;y+=18){ctx.globalAlpha=.13*x/w;ctx.fillRect(x,y,1,1)}ctx.globalAlpha=1;
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.clip();ctx.fillStyle='#202f29';ctx.fill();
  ctx.strokeStyle='#415649';ctx.lineWidth=.7;
  for(let a=-180;a<180;a+=15)line(Array.from({length:181},(_,i)=>[a,i-90]));
  for(let b=-75;b<=75;b+=15)line(Array.from({length:361},(_,i)=>[i-180,b]));
  ctx.fillStyle='#62796a';ctx.strokeStyle='#8ca491';
  for(const shape of land){ctx.beginPath();shape.forEach(([a,b],i)=>{const [x,y]=project(a,b);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.restore();ctx.strokeStyle='#789080';ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.stroke();
  const [px,py]=project(120.65,15.05);ctx.fillStyle='#ecffd9';ctx.beginPath();ctx.arc(px,py,3,0,2*Math.PI);ctx.fill();ctx.strokeStyle='#d9f5d6';ctx.beginPath();ctx.arc(px,py,8,0,2*Math.PI);ctx.stroke();if(w>570){ctx.font='12px monospace';ctx.fillText('PAMPANGA',px+13,py-5)}
}
