import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { Card, RichText, ScreenTitle } from '@/components/course-player/ui';
import type { FormCompletionScreen, PracticeFormField } from './types';
import { formMatches } from './formMatching';

type State = 'pending' | 'wrong' | 'correct' | 'assisted';
type Entry = { field: PracticeFormField; entered: string; state: State; attempts: number; heard: boolean; failed: boolean };
type RecordSet = { entries: Entry[]; completed: boolean };

export const FormCompletionView: React.FC<{screen: FormCompletionScreen; memory?: Map<string, unknown>; onSubmitted?: () => void}> = ({screen,memory,onSubmitted}) => {
  const tp = useTranslations('lessonPreview');
  const { play } = useLessonAudio();
  const [entries,setEntries] = useState<Entry[]>(() => (memory?.get(screen.id) as RecordSet | undefined)?.entries ?? (screen.fields ?? []).map(field => ({field,entered:field.initial ?? '',state:'pending',attempts:0,heard:false,failed:false})));
  const [playing,setPlaying] = useState<string|null>(null);
  const live=useRef(true);
  useEffect(() => { live.current=true; return () => {live.current=false;}; }, []);
  const finished = (e:Entry) => e.state==='correct'||e.state==='assisted';
  const done=entries.length>0&&entries.every(finished);
  const sourceRecords=(screen.sources ?? []).map(id => memory?.get(id) as RecordSet|undefined);
  const reviewReady=sourceRecords.length>0&&sourceRecords.every(r=>r?.completed);
  const reviewEntries=sourceRecords.flatMap(r=>r?.completed?r.entries:[]);
  const sent=useRef(false);
  useEffect(() => {
    if(screen.mode==='edit') memory?.set(screen.id,{entries,completed:done});
    if((screen.mode==='review'?reviewReady:done)&&!sent.current){sent.current=true;onSubmitted?.();}
  },[entries,done,reviewReady,screen.id,screen.mode,memory,onSubmitted]);
  const update=(id:string,fn:(e:Entry)=>Entry)=>setEntries(old=>old.map(e=>e.field.id===id?fn(e):e));
  const listen=async(e:Entry,slow=false)=>{
    if(!e.field.audio||playing)return;
    setPlaying(e.field.id);
    let ok=false;
    try{ok=await play(e.field.audio,slow);}catch{ok=false;}
    if(!live.current)return;
    update(e.field.id,x=>({...x,heard:x.heard||ok,failed:!ok}));
    setPlaying(null);
  };
  const canCheck=!done&&entries.every(e=>finished(e)|| (!!e.entered.trim()&&(!e.field.audio||e.heard)));
  const check=()=>{
    if(!canCheck)return;
    setEntries(old=>old.map(e=>finished(e)?e:{...e,attempts:e.attempts+1,state:formMatches(e.field.kind,e.entered,e.field.answer)?'correct':'wrong'}));
  };
  const help=(e:Entry)=>{
    if(finished(e)||!(e.attempts>=2||e.failed))return;
    update(e.field.id,x=>({...x,entered:x.field.answer,state:'assisted'}));
  };
  const label=(f:PracticeFormField)=><><span>{f.label}</span><span lang="ar" dir="rtl" className="block text-sm font-normal text-muted-foreground">{f.meaning}</span></>;
  const reference=screen.reference&&<dl className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-x-3 gap-y-2 text-sm">{screen.reference.rows.map((r,i)=><React.Fragment key={i}><dt className="text-muted-foreground">{r.label}</dt><dd dir="ltr" className="min-w-0 break-words font-semibold [overflow-wrap:anywhere]">{r.value}</dd></React.Fragment>)}</dl>;
  const errorText=(e:Entry)=>e.field.kind==='phone'?(e.entered.trim().replace(/[٠۰]/g,'0').startsWith('0')?tp('formPhone'):tp('formZero')):e.field.kind==='email'?tp('formEmail'):e.field.kind==='age'?tp('formAge'):e.field.kind==='address'?tp('formAddress'):tp('formName');
  return <div className="space-y-4" data-form-completion="">
    <ScreenTitle>{screen.title}</ScreenTitle><p className="text-muted-foreground"><RichText text={screen.prompt}/></p>
    {screen.reference&&(screen.reference.collapsible?<details open className="sticky top-0 z-10 rounded-2xl border border-border bg-background p-3"><summary className="cursor-pointer font-semibold">{screen.reference.title}</summary><div className="mt-3">{reference}</div></details>:<Card className="space-y-2 p-3"><p className="font-semibold">{screen.reference.title}</p>{reference}</Card>)}
    <Card className="space-y-3 p-4"><p className="text-xs text-muted-foreground">{tp('formFictional')}</p><h2 className="font-semibold">{screen.form_title}</h2>
    {screen.mode==='review' ? <>
      {!reviewReady&&<p role="status">{tp('formIncomplete')}</p>}
      {reviewEntries.map(e=><div key={e.field.id} className="border-t border-border pt-2"><div className="text-sm font-semibold">{label(e.field)}</div><p dir="ltr" className="break-words [overflow-wrap:anywhere]">{e.field.answer}</p>{e.state==='assisted'&&<p className="text-sm text-muted-foreground">{tp('formHelped')}</p>}{e.entered!==e.field.answer&&<p className="text-sm text-muted-foreground">{tp('formEntered')} <bdi>{e.entered}</bdi></p>}</div>)}
      {reviewReady&&<p role="status" className="text-sm text-muted-foreground">{tp(reviewEntries.some(e=>e.state==='assisted')?'formCompleteHelp':'formRecorded')}</p>}
    </> : <>
      {entries.map(e=><div key={e.field.id} data-form-field={e.field.id} data-state={e.state} className="space-y-2 border-t border-border pt-3">
        <label htmlFor={screen.id+'-'+e.field.id} className="block font-semibold">{label(e.field)}</label>
        {e.field.audio&&<div className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/40 p-2">
          <button type="button" disabled={playing!==null} onClick={()=>void listen(e)} className="rounded-lg bg-primary px-3 py-2 text-primary-foreground text-sm font-semibold">{tp('hiddenListen')}</button>
          <button type="button" disabled={playing!==null} onClick={()=>void listen(e,true)} className="rounded-lg border border-border px-3 py-2 text-sm">{tp('hiddenSlow')}</button>
          <span role="status" className="text-sm text-muted-foreground">{tp(playing===e.field.id?'hiddenPlaying':e.failed?'hiddenUnavailable':e.heard?'hiddenHeard':'hiddenPrompt')}</span>
        </div>}
        <input id={screen.id+'-'+e.field.id} dir="ltr" autoComplete="off" spellCheck={false} autoCapitalize={e.field.kind==='name'?'words':'off'} type="text" inputMode={e.field.kind==='phone'||e.field.kind==='age'?'numeric':e.field.kind==='email'?'email':'text'} value={e.entered} readOnly={finished(e)} disabled={!!e.field.audio&&!e.heard&&!finished(e)} aria-invalid={e.state==='wrong'} aria-describedby={screen.id+'-'+e.field.id+'-feedback'} onChange={ev=>{const entered=ev.target.value;update(e.field.id,x=>({...x,entered,state:'pending'}));}} onKeyDown={ev=>{if(ev.key==='Enter'){ev.preventDefault();check();}}} placeholder={tp(e.field.audio?'formListenType':'formPlaceholder')} className={'w-full min-w-0 rounded-xl border bg-background px-3 py-3 text-base '+(e.state==='wrong'?'border-red-500':e.state==='correct'?'border-emerald-500':'border-border')}/>
        <p id={screen.id+'-'+e.field.id+'-feedback'} role="status" className="text-sm text-muted-foreground">{e.state==='wrong'?errorText(e):e.state==='assisted'?tp('formHelped'):e.state==='correct'?(e.field.kind==='name'&&e.entered!==e.field.answer?tp('formCorrect')+' '+e.field.answer:tp('formCorrect')):''}</p>
        {!finished(e)&&(e.attempts>=2||e.failed)&&<button type="button" className="text-sm underline" onClick={()=>help(e)}>{tp('formShowHelp')}</button>}
      </div>)}
      <button type="button" disabled={!canCheck} onClick={check} className="w-full rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-40">{screen.check_label??tp('formCheck')}</button>
      {done&&<p role="status" className="text-sm font-medium">{tp(entries.some(e=>e.state==='assisted')?'formCompleteHelp':'formAllCorrect')}</p>}
    </>}
    </Card>
  </div>;
};
