import React from 'react';
import { Card, CardContent } from './ui/card';

const Projects = () => {
  const projects = [
    {
      title: "Riverstone Suspension Bridge",
      category: "INFRASTRUCTURE",
      description: "Lead structural engineer for a 400m span crossing, focused on seismic resilience and material durability.",
      image: "https://images.unsplash.com/photo-1545622783-b3e021430fee?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "The Apex Plaza",
      category: "STRUCTURAL DESIGN",
      description: "Integrated BIM workflows to design a 30-story mixed-use tower with a post-tensioned concrete core.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Metro-Transit Expansion",
      category: "URBAN SYSTEMS",
      description: "Oversaw site surveys and foundation stabilization for a new 15km subterranean transit corridor.",
      image: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold mb-12 flex flex-col items-start gap-2 text-slate-900">
          Select Projects
          <div className="w-12 h-1 bg-[#6c5bfa]"></div>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-md group">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <p className="text-xs font-bold text-[#6c5bfa] uppercase tracking-wider mb-2">
                  {project.category}
                </p>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{project.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
