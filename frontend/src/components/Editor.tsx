import {useState,type FormEvent} from 'react';
import {useQuery} from '@tanstack/react-query';
import {rowsQuery,label,today,type Row} from '../lib/api';
import {type Field} from '../lib/resources';
import {Button,ErrorBox,Modal} from './ui';
export function referenceName(r:Row){return [r.full_name||r.name||r.title||r.student_name||r.reference_no||r.room_no||r.id,r.admission_no||r.asset_tag||r.employment_code||r.hostel_name||''].filter(Boolean).join(' · ');}
export function FieldControl({field,value,onChange,all=false}:{field:Field;value:any;onChange:(v:any)=>void;all?:boolean}){
 const {data=[],error}=useQuery({...rowsQuery('/'+(field.ref||'students')),enabled:field.type==='ref'});
 const common={id:'f-'+field.name,'aria-label':label(field.name),required:!all&&field.required};
 if(field.type==='checkbox')return <label className="check-field"><input type="checkbox" {...common} checked={!!value} onChange={e=>onChange(e.target.checked)}/>{label(field.name)}</label>;
 if(field.type==='ref'||field.type==='select')return <><select {...common} value={value??''} onChange={e=>onChange(e.target.value)}><option value="">{all?'All '+label(field.name):'Select '+label(field.name)}</option>{field.type==='ref'?data.map(r=><option key={r.id} value={r.id}>{referenceName(r)}</option>):field.options?.map(o=><option key={o} value={o}>{field.name==='gender'?(o==='M'?'Male':'Female'):o}</option>)}</select>{error&&<ErrorBox error={error}/>}</>;
 if(field.type==='textarea')return <textarea {...common} rows={3} value={value??''} onChange={e=>onChange(e.target.value)}/>;
 return <input {...common} type={['date','time','number','password'].includes(field.type)?field.type:'text'} min={field.min} max={field.max} step={field.step} value={field.type==='date'&&value?String(value).slice(0,10):value??''} onChange={e=>onChange(e.target.value)}/>;
}
export function Editor({title,fields,initial,onClose,onSave}:{title:string;fields:Field[];initial?:Row;onClose:()=>void;onSave:(values:Row)=>Promise<void>}){
 const [values,setValues]=useState<Row>(()=>Object.fromEntries(fields.map(f=>[f.name,initial?.[f.name]??(f.default==='today'?today():f.default)??(f.type==='checkbox'?false:'')])));
 const [error,setError]=useState(''),[saving,setSaving]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setSaving(true);setError('');try{const body=Object.fromEntries(Object.entries(values).filter(([,v])=>initial||v!==''));await onSave(body);onClose();}catch(e){setError(e instanceof Error?e.message:'Could not save');}finally{setSaving(false);}}
 return <Modal title={title} onClose={onClose}><form onSubmit={submit}><ErrorBox error={error}/><div className="form-grid">{fields.map(f=><div key={f.name} className={f.type==='textarea'?'wide':''}>{f.type!=='checkbox'&&<label htmlFor={'f-'+f.name}>{label(f.name)}{f.required?' *':''}</label>}<FieldControl field={f} value={values[f.name]} onChange={v=>setValues(s=>({...s,[f.name]:v}))}/></div>)}</div><footer><Button type="button" variant="quiet" onClick={onClose}>Cancel</Button><Button disabled={saving}>{saving?'Saving…':'Save record'}</Button></footer></form></Modal>;
}
