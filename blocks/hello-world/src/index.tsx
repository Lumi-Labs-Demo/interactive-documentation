import '@notionhq/custom-blocks/nds.css'
import { openExternalUrl } from '@notionhq/custom-blocks/navigation'
import { NotionCustomBlock } from '@notionhq/custom-blocks/react'
import { useState } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import workshopImages from './workshop-images.json'

const steps = [
  {name:'Install the CLI', eyebrow:'GET READY', title:'Start with the Notion CLI', desc:'The Notion CLI, ntn, handles authentication, project setup, local testing, and deployment.', code:'curl -fsSL https://ntn.dev | bash', detail:'Run this command in your terminal. Follow any prompts to finish setup and authenticate.', check:'I’ve installed the CLI'},
  {name:'Create a project', eyebrow:'MAKE A PROJECT', title:'Create your Worker project', desc:'Scaffold a new project to get the files and structure you need to start building.', code:'ntn workers new my-worker', detail:'Replace my-worker with a short, descriptive name. Open the new project in your preferred editor.', check:'My project is ready'},
  {name:'Describe your idea', eyebrow:'DEFINE THE JOB', title:'Tell your coding agent what to build', desc:'Describe the job, where the data comes from, and what the Worker should do. Your coding agent can help turn that into TypeScript.', code:'Build a worker that syncs data from [wherever] to a Notion database', detail:'Make the request specific: include the source, the records or fields you need, and how often data should update.', check:'I’ve described my use case'},
  {name:'Deploy your Worker', eyebrow:'SHIP IT', title:'Deploy to Notion', desc:'When your code is ready, deploy it to Notion’s managed environment from your project directory.', code:'ntn workers deploy', detail:'Follow the CLI output to resolve any errors or finish configuration. Deployment does not guarantee your integration is fully configured.', check:'I’ve deployed my Worker'},
  {name:'Explore in Notion', eyebrow:'PUT IT TO WORK', title:'See your Worker in action', desc:'Depending on what you built, synced data, agent tools, or automations become available in Notion.', code:'', detail:'Open your Worker’s output in Notion and test the expected behavior. Review permissions and any external-service configuration before sharing.', check:'I’ve tested the result'},
]
// Original workshop visuals grouped with the closest guide step.
const imageGroups = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  [11],
  [14, 15, 16],
  [12, 13],
  [17, 18],
]
function App() {
 const [current,setCurrent]=useState(0); const [done,setDone]=useState<boolean[]>(steps.map(()=>false)); const [copy,setCopy]=useState('Copy'); const [linkError,setLinkError]=useState('');
 const step=steps[current], completed=done.filter(Boolean).length
 async function copyCode(){ try { await navigator.clipboard.writeText(step.code); setCopy('Copied'); setTimeout(()=>setCopy('Copy'),2000) } catch { setCopy('Select text to copy'); setTimeout(()=>setCopy('Copy'),3000) } }
 async function openLink(url:string){ setLinkError(''); try { const result=await openExternalUrl(url); if(result.status==='error' && result.error.code!=='user_decline') setLinkError(url); } catch { setLinkError(url); } }
 function go(i:number){setCurrent(i);setCopy('Copy')}
 return <main className="app"><div className="shell">
  <header className="header"><div className="brand"><span className="brand-icon" aria-hidden="true">✳</span><span>WORKERS / FIELD GUIDE</span></div><button className="link-button" onClick={()=>void openLink('https://developers.notion.com/workers/get-started/overview')}>Worker docs ↗</button></header>
  <section className="hero"><div className="tag"><span className="dot"/> A HANDS-ON GUIDE</div><h1>Build your first Worker<span>.</span></h1><p>Turn an idea into a working integration, one step at a time.</p></section>
  <div className="layout"><aside aria-label="Guide steps" className="sidebar"><div className="progress-top"><span>YOUR PROGRESS</span><strong>{completed} / {steps.length}</strong></div><div className="progress" role="progressbar" aria-label="Completed steps" aria-valuemin={0} aria-valuemax={5} aria-valuenow={completed}><span style={{width:`${completed/5*100}%`}}/></div><nav className="steps" aria-label="Steps">{steps.map((s,i)=><button key={s.name} className={'step '+(i===current?'active':'')} onClick={()=>go(i)} aria-current={i===current?'step':undefined}><span className={'step-number '+(done[i]?'done':'')}>{done[i]?'✓':String(i+1).padStart(2,'0')}</span><span>{s.name}</span><span className="step-arrow">›</span></button>)}</nav><p className="session-note">Progress lasts for this session.</p></aside>
  <section className="content" aria-labelledby="step-title"><div className="content-top"><span>STEP {String(current+1).padStart(2,'0')} / 05</span><span className="eyebrow">{step.eyebrow}</span></div><h2 id="step-title">{step.title}</h2><p className="description">{step.desc}</p>
  {step.code && <div className="command"><div className="command-top"><span>{current===2?'EXAMPLE PROMPT':'TERMINAL'}</span><button onClick={()=>void copyCode()}>{copy}</button></div><pre><code>{step.code}</code></pre></div>}
  <details className="visual-guide">
    <summary>Workshop visuals <span>{imageGroups[current].length} {imageGroups[current].length === 1 ? 'image' : 'images'}</span></summary>
    <p>Reference images from the TechCrunch RSS workshop. Some show optional macOS and Claude Code setup specific to that workshop.</p>
    <div className="visual-list">{imageGroups[current].map(i => <figure key={workshopImages[i].src}><img src={workshopImages[i].src} alt={workshopImages[i].alt} loading="lazy" /><figcaption>{workshopImages[i].alt}</figcaption></figure>)}</div>
  </details>
  <div className="tip"><span className="tip-icon" aria-hidden="true">i</span><div><strong>{current===4?'A good final check':'Keep in mind'}</strong><p>{step.detail}</p></div></div>
  <label className="check"><input type="checkbox" checked={done[current]} onChange={e=>setDone(done.map((v,i)=>i===current?e.target.checked:v))}/><span>{step.check}</span></label>
  <div className="actions"><button className="back" disabled={current===0} onClick={()=>go(current-1)}>← Previous</button>{current<4?<button className="next" onClick={()=>go(current+1)}>Next step <span>→</span></button>:<button className="next" onClick={()=>go(0)}>Back to start <span>↗</span></button>}</div>
  </section></div><footer>Based on <button onClick={()=>void openLink('https://app.notion.com/p/349528c500f18030910fe3e8d8449138')}>TechCrunch RSS workshop ↗</button><span>Built for curious builders.</span></footer>
 {linkError && <div role="alert" className="tip"><span>Could not open this link. Copy it into your browser: </span><input aria-label="Link to copy" readOnly value={linkError} onFocus={e=>e.currentTarget.select()} /></div>}
 </div></main>
}
const root=document.getElementById('root'); if(!root) throw new Error('Missing root')
ReactDOM.createRoot(root).render(<NotionCustomBlock><App/></NotionCustomBlock>)
