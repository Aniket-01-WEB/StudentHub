import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building, Clock, IndianRupee, Globe, Users, Briefcase } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { mockProjects } from '../data/mockData';

export default function ProjectDetail() {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [applied, setApplied] = useState(false);
  
  // Use mock project or first one if not found
  const project = mockProjects.find(p => p.id === id) || {
    ...mockProjects[0],
    deliverables: ['Complete source code', 'Documentation', 'Deployment guide'],
    timeline: [{phase: 'Design', duration: '3 days'}, {phase: 'Dev', duration: '10 days'}],
    companyInfo: {name: mockProjects[0].company, description: 'Fast growing startup', website: 'example.com'}
  };

  const handleApply = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
    setApplied(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <Link to="/projects" className="inline-flex items-center gap-1 text-sm text-surface-500 hover:text-primary-500"><ArrowLeft className="w-4 h-4" /> Back to projects</Link>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <Card>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="font-heading text-2xl font-bold mb-2">{project.title}</h1>
                <div className="flex gap-4 text-sm text-surface-500">
                  <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {project.company}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {project.duration}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-xl text-primary-600 dark:text-primary-400">{project.budget}</p>
                <Badge variant={project.level === 'Beginner' ? 'success' : project.level === 'Intermediate' ? 'warning' : 'danger'} className="mt-1">{project.level}</Badge>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Required Skills</h3>
              <div className="flex gap-2 flex-wrap">
                {project.skills.map(s => <Badge key={s} variant="primary">{s}</Badge>)}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Project Description</h3>
              <p className="text-surface-600 dark:text-surface-300 text-sm leading-relaxed whitespace-pre-line">{project.description}</p>
            </div>
          </Card>

          <Card>
            <h3 className="font-heading font-semibold text-lg mb-4">Deliverables</h3>
            <ul className="list-disc list-inside text-sm text-surface-600 dark:text-surface-300 space-y-2">
              {project.deliverables?.map(d => <li key={d}>{d}</li>)}
            </ul>
          </Card>
        </div>

        <div className="w-full md:w-80 space-y-6">
          <Card>
            <Button 
              className="w-full mb-4" 
              size="lg" 
              onClick={() => setIsModalOpen(true)}
              disabled={applied}
            >
              {applied ? 'Application Submitted' : 'Apply Now'}
            </Button>
            <p className="text-xs text-center text-surface-500 flex items-center justify-center gap-1">
              <Users className="w-3 h-3" /> {project.applicants} students applied
            </p>
          </Card>

          <Card>
            <h3 className="font-heading font-semibold mb-4">About the Company</h3>
            <div className="w-12 h-12 rounded-xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mb-3">
              <Briefcase className="w-6 h-6 text-surface-400" />
            </div>
            <h4 className="font-medium mb-2">{project.companyInfo?.name}</h4>
            <p className="text-sm text-surface-500 mb-4">{project.companyInfo?.description}</p>
            <a href="#" className="flex items-center gap-2 text-sm text-primary-500 hover:text-primary-600">
              <Globe className="w-4 h-4" /> Visit Website
            </a>
          </Card>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Apply for Project">
        <form onSubmit={handleApply} className="space-y-4">
          <div className="bg-surface-50 dark:bg-surface-800 p-4 rounded-xl mb-4">
            <h4 className="font-semibold text-sm mb-1">{project.title}</h4>
            <p className="text-xs text-surface-500">{project.company}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Why are you a good fit?</label>
            <textarea className="input-field min-h-[120px]" placeholder="Briefly explain your relevant experience..." required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Proposed Quote (Optional)</label>
            <input type="text" className="input-field" placeholder="e.g. ₹12,000" />
          </div>
          <Button type="submit" className="w-full mt-4">Submit Application</Button>
          <p className="text-xs text-center text-surface-500">Your StudentHub portfolio will be attached automatically.</p>
        </form>
      </Modal>
    </div>
  );
}
