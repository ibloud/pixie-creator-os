/* Creator OS local composition pilot; adapted from Training review b8f7417e. See docs/score-handoff.md. No network for import/edit/export. */
(function () {
  "use strict";
  const pitches = ["C","D","E","F","G","A","B"];
  const accidental = {"-1":"flat","0":"natural","1":"sharp"};
  function checkPitch(step, alter, octave) {
    if (!pitches.includes(step) || !["-1","0","1"].includes(String(alter)) ||
        !/^[0-8]$/.test(String(octave))) throw new Error("Choose a pitch, accidental and octave from the listed options.");
    return {step, alter:Number(alter), octave:Number(octave)};
  }
  function parseScore(text, parser) {
    if (typeof text !== "string" || text.length > 256000) throw new Error("Use a short, uncompressed MusicXML file (up to 256 KB).");
    if (/<!DOCTYPE|<!ENTITY/i.test(text)) throw new Error("External declarations are not supported. Use the included exercise or a plain MusicXML export without a DOCTYPE.");
    const doc = parser.parseFromString(text, "application/xml");
    if (doc.getElementsByTagName("parsererror").length || doc.documentElement?.tagName !== "score-partwise") throw new Error("Use a valid partwise MusicXML score.");
    const children = (node, name) => Array.from(node.children || Array.from(node.childNodes).filter(n=>n.nodeType===1)).filter(n=>n.tagName===name);
    const first = (node, name) => children(node,name)[0];
    const parts = children(doc.documentElement,"part");
    if (parts.length !== 1 || doc.getElementsByTagName("chord").length || doc.getElementsByTagName("backup").length ||
        doc.getElementsByTagName("forward").length || doc.getElementsByTagName("tie").length || doc.getElementsByTagName("tied").length ||
        doc.getElementsByTagName("unpitched").length || doc.getElementsByTagName("grace").length || doc.getElementsByTagName("transpose").length ||
        doc.getElementsByTagName("staff").length) throw new Error("This pilot supports one simple, untied melody only; use a notation editor for multi-part, tied or transposing scores.");
    const measures = children(parts[0],"measure");
    if (!measures.length || measures.length > 32) throw new Error("Use 1–32 measures.");
    const notes = [];
    for (const [mi, measure] of measures.entries()) {
      for (const [ni, note] of children(measure,"note").entries()) {
        const pitch = first(note,"pitch");
        if (!pitch && first(note,"rest")) continue;
        if (!pitch || first(note,"rest")) throw new Error("Unsupported note type.");
        const step = first(pitch,"step")?.textContent, alteration = first(pitch,"alter")?.textContent ?? "0", octave = first(pitch,"octave")?.textContent;
        const duration = first(note,"duration")?.textContent;
        if (!/^\d+$/.test(duration || "") || Number(duration) <= 0) throw new Error("Only ordinary notes with positive durations are supported.");
        if (children(note,"accidental").length > 1 || children(note,"voice").some(v=>v.textContent!=="1") ||
            children(pitch,"step").length!==1 || children(pitch,"octave").length!==1 || children(pitch,"alter").length>1)
          throw new Error("Unsupported note structure.");
        const original = checkPitch(step, alteration, octave);
        notes.push({note,pitch,original,measure:measure.getAttribute("number")||String(mi+1),position:ni+1,duration});
      }
    }
    if (!notes.length || notes.length > 256) throw new Error("Use a melody with 1–256 pitched notes.");
    return {doc,notes};
  }
  function applyPitch(doc, entry, step, alter, octave) {
    const next = checkPitch(step,alter,octave);
    const {pitch,note}=entry;
    const current = pitch.getElementsByTagName("alter")[0];
    const octaveNode=pitch.getElementsByTagName("octave")[0];
    pitch.getElementsByTagName("step")[0].textContent=next.step;
    octaveNode.textContent=String(next.octave);
    if (next.alter) {
      const a=current||doc.createElement("alter");
      a.textContent=String(next.alter);
      if (!current) pitch.insertBefore(a,octaveNode);
    } else if (current) pitch.removeChild(current);
    // An explicit accidental prevents a changed pitch being visually ambiguous.
    let notation=Array.from(note.children||Array.from(note.childNodes).filter(n=>n.nodeType===1)).find(n=>n.tagName==="accidental");
    if (!notation) {
      notation=doc.createElement("accidental");
      const before=Array.from(note.children||Array.from(note.childNodes).filter(n=>n.nodeType===1)).find(n=>["time-modification","stem","notehead","notehead-text","staff","beam","notations","lyric","play","listen"].includes(n.tagName));
      note.insertBefore(notation,before||null);
    }
    notation.textContent=accidental[String(next.alter)];
    return next;
  }
  const name = p=>p.step+(p.alter===1?" sharp":p.alter===-1?" flat":" natural")+" "+p.octave;
  if (typeof module !== "undefined") module.exports={checkPitch,parseScore,applyPitch,name};
  if (typeof document === "undefined") return;
  const nativeFiles = () => window.webkit?.messageHandlers?.pixieScoreFiles;
  const by = id=>document.getElementById("score-"+id);
  const load=by("sample"), file=by("file"), choose=by("note"), step=by("step"), alter=by("alter"), octave=by("octave"), change=by("apply"), save=by("save"), clear=by("clear"), listen=by("listen"), status=by("status");
  if (!load||!file||!choose||!step||!alter||!octave||!change||!save||!clear||!listen||!status) return;
  const nativeOpen=by("native-open"), nativeSave=by("native-save");
  let score=null, revisions=0, sequence=0, busy=false;
  const report = text=>{status.textContent=text;};
  const toggle = enabled=>{[choose,step,alter,octave,change,save,listen,clear,nativeSave].filter(Boolean).forEach(el=>el.disabled=!enabled);};
  function noteLabel(entry,i){return "Measure "+entry.measure+", note "+entry.position+": "+name(entry.original);}
  function selectNote(){const entry=score?.notes[Number(choose.value)];if(!entry)return;step.value=entry.original.step;alter.value=String(entry.original.alter);octave.value=String(entry.original.octave);}
  function open(text, source) {
    const next=parseScore(text,new DOMParser());
    score=next; revisions=0; choose.replaceChildren();
    score.notes.forEach((entry,i)=>{const option=document.createElement("option");option.value=String(i);option.textContent=noteLabel(entry,i);choose.append(option);});
    toggle(true);choose.value="0";selectNote();report(source+" loaded. "+score.notes.length+" editable pitches. Original file stays unchanged.");
  }
  async function begin(reader,source) {
    if(score && revisions && !window.confirm("Discard unsaved pitch edits and open another score?"))return;
    const ticket=++sequence;
    try {const text=await reader();if(ticket===sequence)open(text,source);}
    catch(e){if(ticket===sequence)report(e.message+" Previous score, if any, remains available.");}
  }
  toggle(false);
  load.addEventListener("click",()=>begin(async()=>{if(typeof window.PIXIE_SCORE_EXAMPLE!=="string")throw new Error("Example unavailable; open a local score instead.");return window.PIXIE_SCORE_EXAMPLE;},"Safe Harbor example"));
  file.addEventListener("change",()=>{const selected=file.files?.[0]; if(!selected)return;file.value="";if(selected.size>256000){report("File exceeds the 256 KB pilot limit.");return;}begin(()=>selected.text(),"Local score");});
  choose.addEventListener("change",selectNote);
  change.addEventListener("click",()=>{if(!score)return;try{const i=Number(choose.value),entry=score.notes[i];entry.original=applyPitch(score.doc,entry,step.value,alter.value,octave.value);choose.options[i].textContent=noteLabel(entry,i);revisions++;report("Updated "+noteLabel(entry,i)+". "+revisions+" edit(s); timing unchanged. Save a revised copy when ready.");}catch(e){report(e.message);}});
  save.addEventListener("click",()=>{if(!score)return;const text=new XMLSerializer().serializeToString(score.doc);const url=URL.createObjectURL(new Blob([text],{type:"application/vnd.recordare.musicxml+xml"}));const a=document.createElement("a");a.href=url;a.download="revised-melody.musicxml";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);report("Revised MusicXML download requested. Check Files/Downloads, then reopen the copy to confirm it. Original stays unchanged.");});
  // Native picker is optional. No request occurs on arrival and browser fallback remains available.
  if (nativeFiles() && typeof nativeFiles().postMessage === "function" && nativeOpen && nativeSave) {
    nativeOpen.hidden=false; nativeSave.hidden=false;
    nativeOpen.addEventListener("click",async()=>{
      if(busy)return;
      if(score && revisions && !window.confirm("Discard unsaved pitch edits and open another score?"))return;
      busy=true; nativeOpen.disabled=true;
      const ticket=++sequence;
      try {
        const result=await nativeFiles().postMessage({version:1,action:"open"});
        if(ticket!==sequence)return;
        if(result?.status==="cancelled"){report("Files picker cancelled; working score unchanged.");return;}
        if(result?.status!=="ok"||typeof result.xml!=="string")throw new Error(result?.message||"Native open failed.");
        open(result.xml,"Local Files score");
      } catch(e){if(ticket===sequence)report(e.message+" Previous score, if any, remains available.");}
      finally{busy=false;nativeOpen.disabled=false;}
    });
    nativeSave.addEventListener("click",async()=>{
      if(busy||!score)return;busy=true; nativeSave.disabled=true;const ticket=sequence;
      try{
        const xml=new XMLSerializer().serializeToString(score.doc);
        const result=await nativeFiles().postMessage({version:1,action:"save",xml});
        if(ticket!==sequence)return;
        if(result?.status==="ok")report("Revised score copied to Files. Reopen it to verify; source remains unchanged.");
        else if(result?.status==="cancelled")report("Save cancelled; working score remains available.");
        else throw new Error(result?.message||"Native save failed.");
      }catch(e){if(ticket===sequence)report(e.message+" Use browser download or try again.");}
      finally{busy=false;nativeSave.disabled=!score;}
    });
  }
  clear.addEventListener("click",()=>{if(!score||!window.confirm("Clear this working score? Save a copy first if needed."))return;sequence++;score=null;revisions=0;choose.replaceChildren();toggle(false);report("Working score cleared.");});
  function clearSessionScore(){
    sequence++;score=null;revisions=0;choose.replaceChildren();toggle(false);
    report("Local score cleared with workspace. Saved files remain yours.");
  }
  for (const id of ["reset-yes","import-yes"]) document.getElementById(id)?.addEventListener("click",clearSessionScore);
  window.addEventListener("pixie-creator-connection",clearSessionScore);
  listen.addEventListener("click",async()=>{try{const p=checkPitch(step.value,alter.value,octave.value);const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error("Audio is unavailable. The text pitch remains usable.");
    const ctx=new Audio();await ctx.resume();const osc=ctx.createOscillator(), gain=ctx.createGain();osc.frequency.value=440*Math.pow(2,((p.octave+1)*12+[0,2,4,5,7,9,11][pitches.indexOf(p.step)]+p.alter-69)/12);osc.type="sine";gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.08,ctx.currentTime+.03);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.35);osc.connect(gain);gain.connect(ctx.destination);osc.onended=()=>ctx.close();osc.start();osc.stop(ctx.currentTime+.38);report("Previewing "+name(p)+". This is a reference tone, not the full production mix.");}catch(e){report(e.message);}});
})();
