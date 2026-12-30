import { FormEvent,useEffect,useMemo,useState } from "react";
type Employee={id:number;firstName:string;lastName:string;email:string;department?:string;jobTitle?:string};
const blank={firstName:"",lastName:"",email:"",department:"",jobTitle:""};
export default function App(){
 const [employees,setEmployees]=useState<Employee[]>([]),[form,setForm]=useState(blank),[editing,setEditing]=useState<number|null>(null),[search,setSearch]=useState(""),[error,setError]=useState(""),[loading,setLoading]=useState(true);
 async function load(){setLoading(true);setError("");try{const r=await fetch("/api/employees");if(!r.ok)throw new Error("API returned "+r.status);setEmployees(await r.json());}catch(e){setError(e instanceof Error?e.message:"Unable to load employees");}finally{setLoading(false);}}
 useEffect(()=>{void load();},[]);
 const filtered=useMemo(()=>employees.filter(e=>(e.firstName+" "+e.lastName+" "+e.email+" "+(e.department||"")).toLowerCase().includes(search.toLowerCase())),[employees,search]);
 async function submit(event:FormEvent){event.preventDefault();setError("");try{const r=await fetch(editing?"/api/employees/"+editing:"/api/employees",{method:editing?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});if(!r.ok)throw new Error(await r.text()||"Request failed: "+r.status);setForm(blank);setEditing(null);await load();}catch(e){setError(e instanceof Error?e.message:"Save failed");}}
 function edit(e:Employee){setEditing(e.id);setForm({firstName:e.firstName,lastName:e.lastName,email:e.email,department:e.department||"",jobTitle:e.jobTitle||""});}
 async function remove(id:number){if(!confirm("Delete this employee?"))return;try{const r=await fetch("/api/employees/"+id,{method:"DELETE"});if(!r.ok)throw new Error("Delete failed: "+r.status);await load();}catch(e){setError(e instanceof Error?e.message:"Delete failed");}}
 return <main className="shell">
  <header className="topbar"><div className="brand">P</div><div><b>PeopleOps</b><small>EMPLOYEE MANAGEMENT</small></div><span className="status">● API workspace</span></header>
  <section className="hero"><div><p className="eyebrow">PEOPLE & OPERATIONS</p><h1>Employee directory</h1><p className="muted">A lightweight app delivered through an automated DevSecOps pipeline.</p></div><div className="stat"><b>{employees.length.toString().padStart(2,"0")}</b><small>TEAM MEMBERS</small></div></section>
  {error&&<div className="alert" role="alert">{error}</div>}
  <section className="panel"><div className="panelhead"><div><p className="eyebrow">DIRECTORY</p><h2>{editing?"Update employee":"Add an employee"}</h2></div><span className="tag">CRUD · REST API</span></div>
   <form className="form" onSubmit={submit}>
    <label>First name<input required maxLength={80} value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} placeholder="Alex"/></label>
    <label>Last name<input required maxLength={80} value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})} placeholder="Morgan"/></label>
    <label>Email<input required type="email" maxLength={180} value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="alex@company.com"/></label>
    <label>Department<input maxLength={100} value={form.department} onChange={e=>setForm({...form,department:e.target.value})} placeholder="Engineering"/></label>
    <label>Job title<input maxLength={100} value={form.jobTitle} onChange={e=>setForm({...form,jobTitle:e.target.value})} placeholder="Platform Engineer"/></label>
    <div className="buttons"><button className="primary">{editing?"Save changes":"Add employee"}</button>{editing&&<button type="button" onClick={()=>{setEditing(null);setForm(blank);}}>Cancel</button>}</div>
   </form>
  </section>
  <section className="directory"><div className="panelhead"><div><p className="eyebrow">PEOPLE</p><h2>All employees</h2></div><input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search people…" aria-label="Search employees"/></div>
   {loading?<p className="muted">Loading employees…</p>:filtered.length===0?<div className="empty">No employees found. Add your first team member above.</div>:<div className="tablewrap"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>JOB TITLE</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(e=><tr key={e.id}><td><div className="person"><span className="avatar">{e.firstName[0]}{e.lastName[0]}</span><div><b>{e.firstName} {e.lastName}</b><small>{e.email}</small></div></div></td><td>{e.department||"—"}</td><td>{e.jobTitle||"—"}</td><td><button className="link" onClick={()=>edit(e)}>Edit</button><button className="link danger" onClick={()=>void remove(e.id)}>Delete</button></td></tr>)}</tbody></table></div>}
  </section><footer>PeopleOps · DevSecOps learning project</footer>
 </main>;
}
