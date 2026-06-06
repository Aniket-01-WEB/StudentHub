import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Building, Clock, MapPin, IndianRupee, ArrowUpRight } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SearchBar from '../components/common/SearchBar';
import Select from '../components/common/Select';
import { mockProjects } from '../data/mockData';

export default function ProjectMarketplace() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8">
      <div className="gradient-bg rounded-3xl p-8 text-white">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3">Project Marketplace</h1>
        <p className="text-white/80 max-w-2xl mb-6">Build real-world projects for startups, earn money, and strengthen your portfolio while studying.</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-3xl">
          <div className="flex-1 bg-white/10 rounded-xl border border-white/20 p-1 backdrop-blur-md">
            <SearchBar value={search} onChange={setSearch} placeholder="Search skills, roles (e.g. React Native)..." className="[&_input]:bg-transparent [&_input]:border-none [&_input]:text-white [&_input]:placeholder:text-white/60 [&_svg]:text-white/60" />
          </div>
          <Button variant="secondary" className="bg-white hover:bg-surface-50 text-primary-600 border-none shrink-0">Find Projects</Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Filters sidebar */}
        <Card className="w-full md:w-64 shrink-0 space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Skill Level</h3>
            <Select options={['All Levels', 'Beginner', 'Intermediate', 'Advanced']} placeholder="Select level" />
          </div>
          <div>
            <h3 className="font-semibold mb-3">Duration</h3>
            <Select options={['Any', '< 1 Week', '1-4 Weeks', '1-3 Months']} placeholder="Select duration" />
          </div>
          <div>
            <h3 className="font-semibold mb-3">Budget</h3>
            <Select options={['Any', '< ₹5,000', '₹5,000 - ₹15,000', '> ₹15,000']} placeholder="Select budget" />
          </div>
        </Card>

        {/* Listings */}
        <div className="flex-1 space-y-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium text-surface-500">{mockProjects.length} projects found</p>
            <Select options={['Newest First', 'Highest Budget', 'Relevance']} placeholder="Sort by" />
          </div>
          
          {mockProjects.map(project => (
            <Card key={project.id} className="hover:border-primary-500/50 border border-transparent transition-colors">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-1">{project.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-surface-500">
                    <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {project.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Remote</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {project.duration}</span>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-bold text-lg text-primary-600 dark:text-primary-400">{project.budget}</p>
                  <p className="text-xs text-surface-500">{project.applicants} applicants</p>
                </div>
              </div>
              
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-4 line-clamp-2">{project.description}</p>
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2 flex-wrap">
                  {project.skills.map(skill => <Badge key={skill} variant="neutral">{skill}</Badge>)}
                </div>
                <Link to={`/projects/${project.id}`}>
                  <Button size="sm" icon={ArrowUpRight}>View Details</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
