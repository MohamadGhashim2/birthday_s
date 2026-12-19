/* « ضوّ كانون » — an original 32-bar waltz. All sounds are synthesized locally. */
(() => {
  'use strict';
  const sr = 24000;
  // Each chord gives bass, broken chord, upper colour. The tune is in eighth notes.
  const chords = {
    D:  [38,45,54,57,62,66], AC:[37,45,52,57,61,64], Bm:[35,42,50,54,59,62],
    FA: [45,52,54,57,61,64], G: [43,50,54,59,62,66], DF:[42,50,57,62,64,66],
    Em: [40,47,55,59,62,66], A: [33,45,52,57,61,64], D6:[38,45,54,59,62,66],
    FD: [42,49,52,58,61,66], BG:[47,54,57,62,66,71], EA:[45,52,55,59,62,64],
    GB: [35,43,50,55,59,62], DA:[33,45,54,57,62,66], Gm:[43,50,55,58,62,64]
  };
  const verse = [
    ['D',  69,74,0,73,69,0], ['AC',71,0,69,0,64,0], ['Bm',66,71,0,69,66,64], ['FA',61,0,0,0,64,66],
    ['G',  67,71,74,0,76,0], ['DF',78,0,0,76,74,0], ['Em',71,0,69,67,66,0], ['A', 64,0,0,0,69,73],
    ['D6', 74,0,0,73,69,0], ['AC',71,0,69,0,64,0], ['Bm',66,71,0,74,76,0], ['FA',73,0,69,0,0,66],
    ['G',  67,71,0,69,67,0], ['DF',66,0,0,62,64,0], ['EA',67,0,64,62,61,0], ['D', 62,0,0,0,66,69],
    ['G',  71,0,74,0,78,0], ['A', 76,0,73,74,76,0], ['FD',78,0,0,76,73,70], ['BG',71,0,0,0,0,69],
    ['Em', 67,0,71,0,74,0], ['DF',69,0,66,69,74,0], ['Gm',70,0,67,0,64,0], ['A', 61,0,0,64,69,73],
    ['D',  74,78,0,76,74,0], ['AC',73,0,69,0,64,0], ['Bm',66,71,0,74,76,0], ['FA',73,0,0,69,0,66],
    ['GB', 67,71,0,69,67,0], ['DA',66,0,0,62,64,0], ['EA',67,0,64,62,61,0], ['D6',62,0,0,0,0,0]
  ];
  const timings = [0, .171, .332, .506, .673, .836, 1];
  const chordsAt = [], keys = new Map();
  let ac, track, bus, impulse, active = false, activeSource, position = 0, startAt, epoch = 0;

  // Stiff strings with slightly different tuning, a felt attack, and a quieter
  // resonant tail. One stored waveform per key keeps the synth cheap on phones.
  function key(m, glass = false) {
    const id = glass ? m+128 : m;
    if (keys.has(id)) return keys.get(id);
    const f = 440 * 2 ** ((m-69)/12);
    const size = Math.round(sr*(glass ? 1.75 : 2.85));
    const samples = new Float32Array(size);
    const length = .86*(330/f)**.28;
    const bend = .00011 + .00014*(f/550)**1.3;
    const modes = glass ?
      [[1,.83,.45],[2.003,.16,.24],[3.021,.056,.14],[5.09,.014,.054]] :
      [[1,.65,length*.64],[1.00135,.27,length*1.08],[.9988,.125,length*1.26],
       [2,.39,length*.46],[1.998,.15,length*.32],[3,.21,length*.28],[4,.108,length*.21],
       [5,.062,.092],[6,.033,.079],[7,.019,.06],[9,.01,.03]];
    for (const [ratio,level,decay] of modes) {
      const hz = f*ratio*(glass ? 1 : Math.sqrt(1+bend*(ratio*ratio-1)));
      if (hz>8800) continue;
      const w = Math.PI*2*hz/sr;
      const vol = level / (1+(hz/2500)**2);
      const damp = Math.exp(-1/(decay*sr));
      const filter = 2*Math.cos(w)*damp, sq = damp*damp;
      let prev = 0, last = Math.sin(w)*vol;
      const end = Math.min(size,Math.ceil(decay*sr*8));
      for (let i=0; i<end; i++) {
        samples[i] += last;
        const x = last*filter-prev*sq;
        prev = last; last = x;
      }
    }
    const attack = (glass ? .004 : .007 + 1.15/f)*sr;
    for(let j=0;j<attack;j++) samples[j] *= .5-.5*Math.cos(j*Math.PI/attack);
    keys.set(id,samples);
    return samples;
  }
  function render() {
    let seconds = 0;
    for (let i=0;i<verse.length;i++) {
      const duration = 180/86 * (1+.013*Math.cos(i*1.7)+(i%8===7?.085:0)+(i===31?.195:0));
      chordsAt.push({time:seconds,duration,notes:chords[verse[i][0]]});
      seconds += duration;
    }
    track=ac.createBuffer(2,Math.round(sr*seconds),sr);
    const l=track.getChannelData(0), r=track.getChannelData(1);
    function strike(m,t,vol,life,glassy=false) {
      const data=key(m,glassy);
      const pan=Math.max(-.24, Math.min(.24,(m-59)*.009));
      let p=Math.round(t*sr);
      const n=Math.min(data.length, Math.floor(sr*(life+.32)));
      const fade=1/Math.round(sr*.32);
      const vl=vol*(1-pan), vr=vol*(1+pan);
      for(let j=0;j<n;j++) {
        if(p>=l.length) p=0;
        const sample=data[j]*Math.min(1,(n-j)*fade);
        l[p]+=sample*vl; r[p]+=sample*vr; p++;
      }
    }
    verse.forEach((bar,i)=>{
      const {time:t,duration:d,notes:k}=chordsAt[i];
      const quiet = i===31 || i===15;
      const dynamic=[.92,.83,.89,.85,1,.95,.81,.78][i%8] * (i>=16 && i<24 ? 1.08 : 1);
      const pattern = quiet ? [0,1,2,3,4] : i%2 ? [0,1,3,4,2,3] : [0,1,2,3,4,3];
      pattern.forEach((degree,j)=>{
        const delay=timings[j]*d;
        strike(k[degree], t+delay, dynamic*[.123,.067,.075,.053,.062,.042][j], d-delay-.02);
      });
      if(i%4===2 || i%8===4) strike(k[5],t+d*.341,dynamic*.038,d*.59);
      bar.slice(1).forEach((m,j)=>{
        if(!m)return;
        let gap=j+1;
        while(gap<6 && !bar[gap+1])gap++;
        const at=t+timings[j]*d+.016+.006*Math.cos(.75*i+j*2.4);
        const hold=(timings[gap]-timings[j])*d;
        const v=.195*dynamic*[1,.87,.94,.80,.86,.73][j];
        strike(m,at,v,hold+.12);
        if(j===0 && [0,5,8,12,16,19,20,24,28,31].includes(i))
          strike(m+12,at+.019,.025,1.3,true);
      });
    });
    let peak=.0001;
    for(let j=0;j<l.length;j++) peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]));
    const trim=.49/peak;
    for(let j=0;j<l.length;j++){l[j]*=trim;r[j]*=trim}
    keys.clear();
  }
  function setup() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    bus=ac.createGain();
    bus.gain.value=0;
    bus.connect(ac.destination);
    const room=ac.createConvolver(), wet=ac.createGain();
    wet.gain.value=.215;
    const tail=ac.createBuffer(2,Math.floor(ac.sampleRate*2.7),ac.sampleRate);
    for(let c=0;c<2;c++){
      const data=tail.getChannelData(c);
      let a=0;
      for(let j=0;j<data.length;j++){
        const t=j/ac.sampleRate-.029;
        if(t>0) {
          a=.68*a+.32*(Math.random()*2-1);
          data[j]=a*Math.min(t*20,1)*Math.exp(-t*2.8);
        }
      }
    }
    room.buffer=tail;room.connect(wet);wet.connect(bus);
    impulse=room;
  }
  function voice(buffer) {
    const v=ac.createBufferSource();
    v.buffer=buffer;v.connect(bus);v.connect(impulse);
    return v;
  }
  function stop() {
    epoch++;
    if(!activeSource)return;
    active=false;
    const t=ac.currentTime;
    position=(position+Math.max(0,t-startAt))%track.duration;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setTargetAtTime(0,t,.039);
    activeSource.stop(t+.19);activeSource=null;
  }
  window.score={
    async toggle() {
      if(active){stop();return false}
      const ticket=++epoch;
      try{
        if(!ac)setup();
        await ac.resume();
        if(ticket!==epoch)return active;
        if(!track)render();
        activeSource=voice(track);activeSource.loop=true;
        const t=ac.currentTime;
        startAt=t+.025;
        bus.gain.cancelScheduledValues(t);
        bus.gain.setTargetAtTime(.67,t,.12);
        activeSource.start(startAt,position);
        active=true;
      }catch{stop()}
      return active;
    },
    get playing(){return active},
    chime(index=0) {
      if(!active)return;
      const offset=(position+Math.max(0,ac.currentTime-startAt))%track.duration;
      let i=0;
      while(i+1<chordsAt.length && chordsAt[i+1].time<=offset)i++;
      const k=chordsAt[i].notes, n=Math.abs(index|0)%5;
      const m=k[[2,3,4,5,3][n]]+12;
      let ding=keys.get(-m);
      if(!ding){
        const data=key(m,true);
        ding=ac.createBuffer(1,data.length,sr);
        const lane=ding.getChannelData(0);
        for(let j=0;j<data.length;j++)lane[j]=.062*data[j];
        keys.set(-m,ding);
      }
      voice(ding).start();
    },
    stop
  };
})();
