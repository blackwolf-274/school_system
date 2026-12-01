import {useState,useEffect} from 'react';
import {useQuery,useQueryClient} from '@tanstack/react-query';
import {CheckCheck,Save} from 'lucide-react';
import {request,today,type Row} from '../lib/api';
import {useAuth} from '../lib/auth';
import {FieldControl} from './Editor';
import {Page,Button,ErrorBox,Loading} from './ui';
export function Attendance(){
 const [classId,setClassId]=useState(''),[day,setDay]=useState(today()),[records,setRecords]=useState<Row[]>([]),[saved,setSaved]=useState(false),[saving,setSaving]=useState(false),[error,setError]=useState('');
 const {can}=useAuth(),qc=useQueryClient(),writable=can(['headmaster','academic_master','hod','instructor','matron']);
 const {data,isFetching,error:loadError}=useQuery({queryKey:['/attendance',classId,day],queryFn:()=>request<Row[]>(`/attendance?class_id=${classId}&date=${day}`),enabled:!!classId&&!!day});
 useEffect(()=>{setRecords(data||[]);},[data]);
 useEffect(()=>{setSaved(false);},[classId,day]);
 function update(i:number,k:string,v:any){setRecords(rs=>rs.map((r,n)=>n===i?{...r,[k]:v}:r));setSaved(false);}
 async function save(){setSaving(true);setError('');try{await request('/attendance','POST',{class_id:classId,date:day,records});await qc.invalidateQueries();setSaved(true);}catch(e){setError((e as Error).message);}finally{setSaving(false);}}
 return <Page title="Daily Attendance" subtitle={`${records.filter(r=>r.status==='Present').length} present · ${records.length} students`} actions={writable&&classId?<><Button variant="quiet" onClick={()=>{setRecords(r=>r.map(x=>({...x,status:'Present'})));setSaved(false);}}><CheckCheck size={18}/>Mark all present</Button><Button disabled={saving||!records.length} onClick={save}><Save size={18}/>{saving?'Saving…':'Save attendance'}</Button></>:null}><div className="toolbar"><FieldControl field={{name:'class_id',type:'ref',ref:'classes'}} value={classId} onChange={setClassId}/><input aria-label="Attendance date" type="date" value={day} onChange={e=>setDay(e.target.value)}/></div><ErrorBox error={error||loadError}/>{saved&&<p className="success" role="status">Attendance saved.</p>}{isFetching?<Loading/>:!classId?<p className="empty">Select a class.</p>:<div className="table-wrap"><table><thead><tr><th>Admission no.</th><th>Student</th><th>Status</th><th>Note</th></tr></thead><tbody>{records.map((r,i)=><tr key={r.student_id}><td>{r.admission_no}</td><td>{r.student_name}</td><td><select aria-label={'Attendance for '+r.student_name} disabled={!writable} value={r.status||''} onChange={e=>update(i,'status',e.target.value)}><option value="">Not marked</option>{['Present','Absent','Sick Bay','Workshop Permission'].map(s=><option key={s}>{s}</option>)}</select></td><td><input aria-label={'Note for '+r.student_name} disabled={!writable} value={r.note||''} onChange={e=>update(i,'note',e.target.value)}/></td></tr>)}</tbody></table>{!records.length&&<p className="empty">No active students in this class.</p>}</div>}</Page>;
}
