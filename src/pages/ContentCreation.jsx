import { useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, Video, HelpCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import FileUpload from '../components/common/FileUpload';
import Button from '../components/common/Button';
import { mockCategories } from '../data/mockData';

export default function ContentCreation() {
  const [form, setForm] = useState({ title: '', description: '', category: '', type: 'notes' });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold mb-2">Create Content</h1>
        <p className="text-surface-500">Share your knowledge and start earning from downloads and views.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <h3 className="font-heading font-semibold text-xl mb-6">Upload Details</h3>
          <div className="space-y-6">
            <Input label="Content Title" placeholder="e.g. Complete DSA Guide 2026" required />
            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Description</label>
              <textarea 
                className="input-field min-h-[120px] resize-y" 
                placeholder="What will students learn from this?"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Select label="Category" options={mockCategories} placeholder="Select subject" />
              <Select 
                label="Content Type" 
                options={[{value: 'notes', label: 'Study Notes'}, {value: 'video', label: 'Video Lecture'}, {value: 'project', label: 'Project Code'}]} 
                value={form.type} 
                onChange={v => setForm({...form, type: v})} 
              />
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Main File</label>
              <FileUpload accept={form.type === 'video' ? 'video/*' : '.pdf,.zip'} />
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="font-heading font-semibold mb-4">Thumbnail</h3>
            <FileUpload accept="image/*" preview />
            <p className="text-xs text-surface-500 mt-2 text-center">Recommended: 1280x720px (16:9)</p>
          </Card>

          <Card className="bg-primary-50 dark:bg-primary-900/20 border-primary-100 dark:border-primary-900/50">
            <h4 className="font-semibold text-primary-700 dark:text-primary-400 flex items-center gap-2 mb-3">
              <HelpCircle className="w-4 h-4" /> Earning Potential
            </h4>
            <ul className="space-y-2 text-sm text-primary-600 dark:text-primary-300/80">
              <li>• Notes: ~₹5 per download</li>
              <li>• Videos: ~₹10 per 100 views</li>
              <li>• Projects: Set custom price</li>
            </ul>
          </Card>

          <Button className="w-full" size="lg" icon={UploadCloud}>Publish Content</Button>
        </div>
      </div>
    </div>
  );
}
