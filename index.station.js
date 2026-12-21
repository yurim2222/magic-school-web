function playStation(canvas, onBoarded) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const passenger = new Image();
  passenger.src = 'index.passenger.png';
  const boarding = Array.from({length:4}, (_, i) => {
    const img = new Image();
    img.src = 'index.board-' + i + '.png';
    return img;
  });
  const rect = (x,y,w,h,color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  };
  const polygon = (points,color) => {
    ctx.fillStyle=color;
    ctx.beginPath();
    points.forEach(([x,y],i)=>i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fill();
  };
  const started = performance.now();
  function draw(now) {
    const sec = (now-started)/1000;
    const walk = Math.min(1,sec/2.6);
    const step = Math.min(1,Math.max(0,(sec-2.6)/0.55));
    const door = Math.min(1,Math.max(0,(sec-3.2)/0.55));
    rect(0,0,192,192,'#d69887');
    rect(0,0,192,21,'#a68aa2'); rect(0,21,192,20,'#c99498');
    rect(0,41,192,20,'#e8ae90'); rect(0,61,192,29,'#f3caa2');
    rect(143,34,12,18,'#ffe1a4'); rect(140,38,18,10,'#ffe1a4');
    polygon([[0,76],[26,52],[42,66],[68,43],[96,69],[125,50],[157,69],[180,54],[192,64],[192,95],[0,95]],'#ac8991');
    for(let x=0;x<200;x+=9) {
      const y=68+Math.round(4*Math.sin(x));
      polygon([[x-7,92],[x,y],[x+7,92]],'#536166');
    }
    // Cast iron canopy and its brass-edged station sign.
    polygon([[0,0],[121,0],[89,13],[0,13]],'#28313c');
    rect(0,13,91,3,'#73605e'); rect(10,15,5,125,'#38404a');
    polygon([[13,16],[40,16],[13,37]],'#38404a');
    polygon([[16,18],[30,18],[16,29]],'#d29f90');
    rect(48,15,2,8,'#48444c');rect(74,15,2,8,'#48444c');
    rect(37,23,50,16,'#39424b');rect(38,24,48,14,'#dcb77c');rect(40,26,44,10,'#344553');
    ctx.fillStyle='#ffe5b5';ctx.font='8px sans-serif';ctx.textAlign='center';ctx.fillText('에스텔린',62,34);
    // Red carriage, riveted sill, lit compartments and recessed sliding door.
    rect(0,80,192,59,'#392f3b');rect(3,76,189,5,'#504653');rect(6,74,186,3,'#76616a');
    rect(0,83,192,48,'#a7413d');rect(0,85,192,2,'#df7160');
    rect(0,111,192,3,'#efbd78');rect(0,115,192,13,'#973839');
    rect(0,128,192,4,'#6d3236');rect(0,134,192,4,'#36353d');
    for(const x of [-12,22,56,90,158]) {
      rect(x,89,27,21,'#753738');rect(x+1,90,25,18,'#e6b97b');
      rect(x+3,92,21,14,'#f4d5a3');rect(x+3,92,5,14,'#c8957e');
      rect(x+13,92,2,14,'#886967');rect(x+2,107,23,2,'#60464a');
    }
    rect(122,87,29,49,'#603438');rect(125,89,23,44,'#332f40');
    rect(126,91,21,4,'#ac815f');rect(125,131,23,3,'#d8ad78');
    // Platform tiles recede toward the train.
    rect(0,138,192,54,'#6e6167');rect(0,138,192,3,'#d4b594');
    rect(0,143,192,2,'#b19682');
    for(const y of [151,165,184]) rect(0,y,192,1,'#544f5c');
    for(let x=-32;x<220;x+=39) {
      rect(x+13,145,1,6,'#574f5a');rect(x+26,152,1,13,'#574f5a');rect(x+7,166,1,18,'#574f5a');
    }
    if (passenger.naturalWidth) {
      const x=Math.round(23+walk*113), feet=Math.round(149-step*16);
      const frame=step===1 ? 1 : Math.floor(sec*7)%4;
      ctx.save();
      if(step===1) { ctx.beginPath(); ctx.rect(125,89,23,45); ctx.clip(); }
      if (step > 0 && boarding[frame].naturalWidth) {
        ctx.drawImage(boarding[frame],x-23,feet-42,46,46);
      } else {
        ctx.drawImage(passenger,frame*72,0,72,72,x-23,feet-42,46,46);
      }
      ctx.restore();
    }
    const panel=Math.round(door*12);
    for(const x of [125,148-panel]) {
      rect(x,89,panel,44,'#ad4942');
      if(panel>4) rect(x+2,93,panel-4,15,'#ecc693');
    }
    if(door<1) requestAnimationFrame(draw);
    else onBoarded();
  }
  requestAnimationFrame(draw);
}
