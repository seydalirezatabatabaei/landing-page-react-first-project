
import './App.css';
import CardList from './component/cardlist/CardList';



import Header from './component/header/Header';


import Hero from './component/hero/Hero';

function App() {

  const projects = [
{
title: "Developer Landing Page",
description: "A modern and responsive landing page for developers.",
technologies: ["React", "Tailwind CSS", "Framer Motion"],
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpY-au_OAuwTkEclMHO1e_N7ygc82fmrlWfTLdWId3PA&s=10"
},
{
title: "Task Manager App",
description: "A simple task manager to help users organize their daily tasks.",
technologies: ["React", "Local Storage", "CSS"],
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzQ2qN02aWHrMlADyyNXmHF43tM_9U0xJSYzHzyvmwCA&s=10"
},
{
title: "E-Commerce Website",
description: "A fully responsive e-commerce website design.",
technologies: ["Next.js", "Tailwind CSS", "Stripe"],
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlECQCGzETmgHZZ_QVHhVCcPJsPXcJhhmSNKzcwL3awg&s=10"
},
{
title: "Weather App",
description: "A weather application that shows real-time weather info.",
technologies: ["JavaScript", "API", "CSS"],
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeMaNnkSY8-nWAZRrGOWTXqo7nLT-WSPYGNIOJrFULjw&s=10"
},
{
title: "Blog Website",
description: "A minimal blog website built with modern technologies.",
technologies: ["Next.js", "Markdown", "Tailwind CSS"],
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1BNk_zaDYA6FNdCxGuO3KWwZ_z6zH3_O7VEg1r4IzXg&s=10"
},
{
title: "Personal Portfolio",
description: "A personal portfolio to showcase my work and skills.",
technologies: ["React", "Tailwind CSS", "EmailJS"],
image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdHfoBWRi4gum3bOCFY1kYfXU2bpBzSoLMzTr3q0BAoQ&s"
}
];

  return (
    
   <div className='main'>
    <Header/>
    <CardList projects={projects}/>

     <Hero/>
    </div>
  );
}

export default App;
