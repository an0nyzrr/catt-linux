import {useState} from "react";
import {House,Compass,Bookmark,Download,Puzzle,Settings,Search,Bell,Cat,Play,Heart,MessageCircle,Share2,SlidersHorizontal} from "lucide-react";
const pages=[["For you",House],["Discover",Compass],["Saved",Bookmark],["Downloads",Download],["Plugins",Puzzle],["Settings",Settings]] as const;
export default function App(){
 const [page,setPage]=useState("For you"); const [liked,setLiked]=useState(false);
 return <div className="shell">
  <aside className="sidebar">
   <div className="brand"><i><Cat/></i>CATT <small>DESKTOP</small></div>
   <div className="workspace"><b className="avatar">C</b><span><strong>My workspace</strong><small>Personal profile</small></span>⌄</div>
   <label>WORKSPACE</label><nav>{pages.map(([name,Icon])=><button key={name} className={page===name?"active":""} onClick={()=>setPage(name)}><Icon size={18}/>{name}</button>)}</nav>
   <footer>● &nbsp; CATT Preview <small>v0.1.0</small></footer>
  </aside>
  <main><header><span>CATT　/　<b>{page}</b></span><div className="search"><Search size={16}/> Search videos, creators...</div><Bell size={18}/><b className="avatar">C</b></header>
   {page==="For you"?<section>
    <div className="intro"><div><label>✦ YOUR PERSONAL FEED</label><h1>A little corner<br/>of the internet<span>.</span></h1><p>Your videos, your rules. Welcome to CATT.</p></div><button className="filter"><SlidersHorizontal size={16}/> Feed settings</button></div>
    <div className="tabs"><b>For you</b><span>Following</span><span>Recently watched</span></div>
    <div className="layout"><article><div className="visual"><div className="sun"/><div className="hills"/><small>●　PREVIEW CARD</small><button className="play"><Play fill="currentColor"/></button><h2>A slower kind of Sunday.</h2><p>A quiet moment, saved for later.</p></div>
     <div className="meta"><div className="creator"><b className="avatar">m</b><span><strong>@mellow.days</strong><small>Original sound · mellow days</small></span><button>Follow</button></div><p>Collecting little moments that make an ordinary day feel special.</p><a>#slow living　 #dailyvlog　 #cozy</a></div>
    </article><div className="actions"><button onClick={()=>setLiked(!liked)}><Heart fill={liked?"currentColor":"none"}/><small>{liked?"2.5k":"2.4k"}</small></button><button><MessageCircle/><small>128</small></button><button><Share2/><small>Share</small></button><button><Bookmark/><small>Save</small></button></div>
    <div className="rail"><div className="panel"><label>QUICK ACCESS</label><p>▣　<b>Saved videos</b><small>12</small></p><p>⇩　<b>Downloads</b><small>4</small></p></div><div className="panel tip"><b>Make it yours</b><p>Explore themes, plugins and little details to shape your CATT experience.</p><button onClick={()=>setPage("Settings")}>Personalize CATT ↗</button></div><small>CATT DESKTOP · BUILT FOR YOUR SPACE<br/>Not affiliated with TikTok.</small></div></div>
   </section>:<div className="empty"><Cat size={34}/><label>CATT WORKSPACE</label><h1>{page}</h1><p>This section is part of the interface foundation. Its functionality will be added in the next development steps.</p><button onClick={()=>setPage("For you")}>Back to home</button></div>}
  </main>
 </div>;
}