import { useState } from 'react'
import './Skills.css'

import {
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiFastapi,
  SiFlask,
  SiGithub,
  SiJavascript,
  SiJira,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiStreamlit,
  SiSupabase,
} from 'react-icons/si'

const DATA = {
Languages: [
{ name: 'Python', icon: <SiPython /> },
{ name: 'JavaScript', icon: <SiJavascript /> },
{ name: 'C++', icon: <SiCplusplus /> },
],

'Frameworks & Libraries': [
{ name: 'React.js', icon: <SiReact /> },
{ name: 'Node.js', icon: <SiNodedotjs /> },
{ name: 'FastAPI', icon: <SiFastapi /> },
{ name: 'Flask', icon: <SiFlask /> },
{ name: 'Next.js', icon: <SiNextdotjs /> },
{ name: '.NET', icon: <SiDotnet /> },
{ name: 'LangChain', icon: <SiLangchain /> },
{ name: 'Streamlit', icon: <SiStreamlit /> },
],

Databases: [
{ name: 'MySQL', icon: <SiMysql /> },
{ name: 'MongoDB', icon: <SiMongodb /> },
{ name: 'SQLite', icon: <SiSqlite /> },
{ name: 'ChromaDB', icon: 'db' },
{ name: 'Pinecone', icon: 'db' },
{name: 'Supabase' , icon: <SiSupabase/> },
],

Tools: [
{ name: 'GitHub', icon: <SiGithub /> },
{ name: 'Jira', icon: <SiJira /> },
{ name: 'Postman', icon: <SiPostman /> },
{ name: 'Docker', icon: <SiDocker /> },
],
}

export default function Skills() {
const [open, setOpen] = useState(null)

const renderIcon = (icon) => {
if (!icon) return null
if (typeof icon === 'string') return <span className="skills__icon">●</span>
return icon
}

return (
<section className="skills">

<h2 className="skills__title">Skills</h2>

<div className="skills__stack">

{Object.entries(DATA).map(([cat, items]) => (

<div key={cat} className="skills__block">

{/* BUTTON
<button
className={`skills__button ${open === cat ? 'active' : ''}`}
onClick={() => setOpen(open === cat ? null : cat)}
>
{cat}
</button> */}

{/* MARQUEE */}
<div className="skills__marquee">
<div className="skills__track">

{/* TRIPLE DUPLICATION = TRUE INFINITE */}
{[...items, ...items, ...items, ...items].map((s, i) => (
<div key={i} className="skills__item">
{renderIcon(s.icon)}
<span>{s.name}</span>
</div>
))}

</div>
</div>

</div>
))}

</div>
</section>
)
}