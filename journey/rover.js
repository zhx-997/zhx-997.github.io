/* Y-up. The chassis and wheel centres share a single rolling radius.
   The pencil pivots at its graphite point, on the drawing plane. */
window.makeRover = function ({box, rod, ball, mat, group}) {
  const tau = 2 * Math.PI, cos = Math.cos, sin = Math.sin;
  const ivory = mat('#ede6d6', .07, .32), pearl = mat('#f8f2e6', .09, .26),
    graphite = mat('#343941', .36, .39), rubber = mat('#181d22', .03, .84),
    tread = mat('#23292e', .04, .71), black = mat('#090e14', .18, .34),
    slot = mat('#050a0f', 0, .86), steel = mat('#abafb0', .82, .31),
    brass = mat('#dfa450', .76, .27), yellow = mat('#efa638', .29, .33),
    glass = mat('#102131', .52, .12), blue = mat('#1b5363', .53, .17),
    ice = mat('#93f6ff', .15, .23, 1.95), warm = mat('#ffc465', .13, .3, 1.42);
  const up = (x,z,a,b,r,m,t=r,n=24) => rod([x,a,z],[x,b,z],r,m,t,n);
  const fore = (y,z,a,b,r,m,t=r,n=24) => rod([a,y,z],[b,y,z],r,m,t,n);
  const across = (x,y,a,b,r,m,t=r,n=24) => rod([x,y,a],[x,y,b],r,m,t,n);

  group('rover', () => {
    // Underslung drive unit and a single ball transfer at the nose.
    box([-.01,.206,0],[.69,.178,.428],graphite,.042);
    across(-.076,.178,-.309,.309,.055,steel);
    ball([.311,.061,0],.061,steel);
    up(.311,0,.073,.116,.069,rubber,.08);
    up(.311,0,.112,.156,.082,graphite);
    box([-.013,.288,0],[.875,.137,.538],graphite,.041);
    box([-.011,.344,0],[.918,.064,.559],rubber,.025);
    box([-.015,.369,0],[.902,.025,.584],yellow,.011);
    box([-.015,.43,0],[.926,.134,.645],ivory,.052);

    // A single smoked-glass panel, separate recessed stereo objectives,
    // anodised lens barrels and narrow illuminated focus rings.
    box([.433,.408,0],[.072,.139,.525],black,.035);
    box([.457,.409,0],[.030,.117,.493],glass,.014);
    for (const sign of [-1,1]) {
      const z=.138*sign;
      fore(.409,z,.469,.478,.051,graphite,.049,32);
      fore(.409,z,.478,.482,.047,steel,.046,32);
      fore(.409,z,.482,.486,.045,black,.042,32);
      fore(.409,z,.486,.488,.036,blue,.035,32);
      fore(.409,z,.488,.489,.029,ice,.028,32);
      fore(.409,z,.489,.493,.026,glass,.022,32);
      fore(.409,z,.493,.494,.013,black);
      fore(.422,z+.009,.493,.495,.0042,ice,.0036,10);
      fore(.401,z-.012,.493,.494,.0027,blue,.0025,8);
      // Soft bumper returns, a side marker and pressure-equalisation slots.
      const side=.3225*sign;
      box([.327,.427,side],[.119,.028,.006],graphite);
      box([.347,.427,side*1.012],[.061,.011,.003],warm);
      for(let j=0;j<6;j++){
        box([-.36+j*.023,.43,side],[.011,.031,.0035],graphite,0);
      }
      for (const x of [-.397,.231]){
        across(x,.428,side*.992,side*1.012,.012,brass,.011,12);
        across(x,.428,side*1.012,side*1.015,.005,graphite,.005,6);
      }
      // Edge fasteners and their hex sockets.
      for (const x of [-.372,.355]) {
        up(x,.233*sign,.495,.4985,.015,brass,.0135,12);
        up(x,.233*sign,.4985,.499,.006,graphite,.006,6);
      }
    }
    box([.473,.411,0],[.004,.009,.041],ice);
    box([.428,.302,0],[.049,.058,.435],rubber,.016);
    for(const z of [-.167,.167]) fore(.302,z,.447,.458,.0225,glass,.021,16);

    // Recessed rear charging bay, two terminals and status lamp.
    box([-.469,.414,0],[.026,.083,.332],graphite,.012);
    box([-.482,.416,0],[.003,.034,.096],slot);
    box([-.484,.416,0],[.002,.009,.074],steel);
    for(const z of [-.122,.122]) fore(.415,z,-.481,-.486,.018,brass,.016,12);
    fore(.414,.078,-.481,-.485,.006,ice,.006,10);
    box([-.448,.307,0],[.036,.053,.438],rubber,.014);

    // Flush inspection hatch and a low-profile directional mark on the lid.
    box([.185,.493,0],[.345,.012,.371],graphite,.005);
    box([.185,.496,0],[.339,.011,.364],pearl,.005);
    for(let j=0;j<5;j++) box([.061+j*.018,.5017,0],[.008,.001,.212],graphite);
    for(const sign of [-1,1]){
      box([.259,.502,.032*sign],[.093,.0015,.019],yellow,0,sign*.84);
    }
    box([-.017,.497,0],[.037,.006,.138],black);
    for(let j=-1;j<=1;j++)box([-.017,.5,j*.04],[.014,.002,.029],j===1?blue:ice);

    // Isolated lidar drum. The dark band sits between two protective lips.
    const x=-.215;
    up(x,0,.495,.52,.148,graphite,.137,40);
    up(x,0,.52,.53,.135,brass,.133,40);
    up(x,0,.53,.589,.122,glass,.122,40);
    for(let i=0;i<6;i++){
      const a=tau*i/6;
      box([x+.121*cos(a),.559,-.121*sin(a)],[.009,.057,.017],graphite,0,a);
    }
    fore(.561,.042,x+.106,x+.119,.011,blue,.011,16);
    fore(.561,.042,x+.119,x+.12,.006,ice,.006,12);
    up(x,0,.589,.599,.13,black,.134,40);
    up(x,0,.599,.634,.134,ivory,.132,40);
    up(x,0,.634,.646,.132,pearl,.118,40);
    up(x,0,.646,.648,.08,ivory,.08,32);
    up(x,0,.648,.65,.022,brass,.021,20);
  });

  for (const s of [-1,1]) group(s>0?'nearWheel':'farWheel', () => {
    // Local Z is the drive axle. Chamfered tyre shoulders, diagonal tread,
    // countersunk bolts and one index mark make actual rolling visible.
    const disc=(a,b,r,m,t=r,n=32)=>across(0,0,a*s,b*s,r,m,t,n);
    disc(-.059,-.046,.157,rubber,.172);
    disc(-.046,.046,.172,rubber);
    disc(.046,.059,.172,rubber,.157);
    for(let j=0;j<24;j++){
      const a=tau*j/24, b=a+.114*s;
      rod([.171*cos(a),.171*sin(a),-.046],[.171*cos(b),.171*sin(b),.046],
          .007,tread,.007,6);
    }
    disc(.058,.06,.137,tread,.135);
    disc(.06,.061,.122,black);
    disc(.061,.065,.109,steel,.104);
    disc(.065,.067,.101,graphite,.098);
    disc(.067,.069,.085,ivory,.083);
    disc(.069,.073,.047,graphite,.041);
    disc(.073,.077,.027,brass,.025,6);
    disc(.077,.078,.011,slot,.011,6);
    for(let j=0;j<6;j++){
      const a=tau*j/6,b=.065*cos(a),c=.065*sin(a);
      across(b,c,.069*s,.07*s,.010,black,.010,10);
      across(b,c,.07*s,.072*s,.0065,steel,.0065,6);
    }
    box([0,.116,.066*s],[.022,.039,.004],yellow);
  });

  group('pencil', () => {
    const wood = mat('#e6b678', .01, .76), grain = mat('#b78250', 0, .86),
      lead = mat('#373942', .39, .57), paint = mat('#e69a29', .03, .33),
      ink = mat('#52321d', .19, .49), foil = mat('#fbd679', .74, .27),
      eraser = mat('#bd6955', 0, .9);
    const magnitude = Math.hypot(2.2,3.9,1.2), d=[2.2,3.9,1.2].map(v=>v/magnitude);
    const l=Math.hypot(d[1],d[2]), u=[0,d[2]/l,-d[1]/l],
      v=[-l,-d[0]*u[2],d[0]*u[1]];
    // Coordinates are distance along the pencil, angle around it and
    // distance from its axis. The basis matches the renderer's rod seams.
    const at = (x,a=0,r=0,w=0)=>d.map((t,i)=>t*x+
      u[i]*(r*cos(a)-w*sin(a))+v[i]*(r*sin(a)+w*cos(a)));
    const section=(a,b,r,m,t=r,n=6)=>rod(at(a),at(b),r,m,t,n);
    section(0,.097,0,lead,.0195,9);
    section(.089,.44,.0185,wood,.092);
    section(.44,magnitude-.534,.092,paint);
    const face=.092*cos(tau/12);
    for(let side=0;side<6;side++){
      const a=(side+.5)*tau/6;
      // Fine cedar streaks stop at irregular sharpened edges.
      const chip = (x,w)=>at(.089+.351*x,a,(.0185+.0735*x)*cos(tau/12),w*x);
      for(let i=0;i<3;i++){
        const w=(i-1)*.024+.003*sin(3*side+i);
        const start=.08+.32*Math.abs(sin(side+5*i)),end=.9+.095*cos(side+7*i);
        rod(chip(start,w),chip(end,w+.004),.00036,grain,.00165,4);
      }
      rod(at(.449,a,face,.036),at(magnitude-.536,a,face,.036),.0019,foil,.0019,5);
      if(side%2)continue;
      // Hot-stamped grade on alternating faces.
      const stamp=(x,w,y,q)=>rod(at(x,a,face,w),at(y,a,face,q),.0031,ink,.0031,5);
      stamp(.718,-.019,.718,.019);stamp(.754,-.019,.754,.019);stamp(.718,0,.754,0);
      stamp(.78,-.019,.78,.019);
      for(const off of [-.019,0]){
        stamp(.78,off,.806,off);stamp(.806,off,.813,off+.009);
        stamp(.813,off+.009,.806,off+.019);stamp(.806,off+.019,.78,off+.019);
      }
      stamp(.857,0,1.182,0);
    }
    section(.55,.575,.0926,ink); section(.584,.594,.0926,foil);
    const end=magnitude;
    section(end-.59,end-.548,.0924,ink);
    section(end-.535,end-.222,.093,steel,.093,28);
    for(const t of [.51,.48,.27,.24]) section(end-t,end-t+.014,.097,brass,.097,28);
    section(end-.414,end-.338,.094,brass,.094,28);
    section(end-.222,end-.015,.088,eraser,.087,24);
    section(end-.015,end,.087,eraser,.075,24);
  });
};
