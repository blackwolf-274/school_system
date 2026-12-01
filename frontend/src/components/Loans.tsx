import {useState} from 'react';
import {useSuspenseQuery,useQueryClient} from '@tanstack/react-query';
import {Plus,RotateCcw} from 'lucide-react';
import {rowsQuery,request,date,type Row} from '../lib/api';
import {useAuth} from '../lib/auth';
import type {Field} from '../lib/resources';
import {Editor} from './Editor';
import {Page,Button,Badge,ErrorBox} from './ui';
export function Loans({tools}:{tools:boolean}){
 const path=tools?'/tool-loans':'/book-loans';const {data:rows}=useSuspenseQuery(rowsQuery(path));const qc=useQueryClient(),{can}=useAuth();const writable=can(tools?['headmaster','hod','storekeeper']:['headmaster','librarian']);
 const [open,setOpen]=useState(false),[q,setQ]=useState(''),[error,setError]=useState(''),[returning,setReturning]=useState<number|null>(null);
 const fields:Field[]=[{name:tools?'item_id':'book_id',type:'ref',ref:tools?'inventory':'books',required:true},...(tools?[{name:'borrower_type',type:'select',options:['Student','Instructor'],default:'Student',required:true}]:[]),{name:'student_id',type:'ref',ref:'students'},{name:'staff_id',type:'ref',ref:'staff'},...(tools?[{name:'quantity',type:'number',default:1,min:1,step:'1'}]:[]),{name:'days',type:'number',default:tools?7:14,min:1,max:365,step:'1'},...(tools?[{name:'remarks',type:'textarea'}]:[])];
 async function issue(v:Row){if(tools){if(v.borrower_type==='Student')delete v.staff_id;else delete v.student_id;}else if(v.student_id&&v.staff_id)throw new Error('Choose only one student or staff borrower.');await request(path,'POST',v);await qc.invalidateQueries();}
 async function returned(r:Row){setReturning(r.id);setError('');try{await request(`${path}/${r.id}/return`,'POST',{});await qc.invalidateQueries();}catch(e){setError((e as Error).message);}finally{setReturning(null);}}
 const filtered=rows.filter(r=>Object.values(r).some(v=>String(v??'').toLowerCase().includes(q.toLowerCase())));
 return <Page title={tools?'Workshop Tool Loans':'Library Book Loans'} subtitle={`${rows.filter(r=>r.status!=='Returned').length} outstanding loans`} actions={writable&&<Button onClick={()=>setOpen(true)}><Plus size={18}/>Issue {tools?'tools':'book'}</Button>}><ErrorBox error={error}/><div className="toolbar"><input aria-label="Search loans" placeholder="Search borrower or item…" value={q} onChange={e=>setQ(e.target.value)}/></div><div className="table-wrap"><table><thead><tr><th>{tools?'Item':'Book'}</th><th>Borrower</th>{tools&&<th>Quantity</th>}<th>Issued</th><th>Due</th><th>Status</th><th>Returned</th><th>Action</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td>{tools?r.item_name:r.title}</td><td>{r.borrower}</td>{tools&&<td>{r.quantity}</td>}<td>{date(r.issued_on)}</td><td>{date(r.due_on)}</td><td><Badge>{r.status}</Badge></td><td>{date(r.returned_on)}</td><td>{writable&&r.status!=='Returned'&&<Button variant="quiet" disabled={returning===r.id} onClick={()=>returned(r)}><RotateCcw size={16}/>Return</Button>}</td></tr>)}</tbody></table>{!filtered.length&&<p className="empty">No matching loans.</p>}</div>{open&&<Editor title={tools?'Issue tools':'Issue book'} fields={fields} onClose={()=>setOpen(false)} onSave={issue}/>}</Page>;
}
