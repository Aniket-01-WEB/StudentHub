import { MapPin, Link as LinkIcon, Code, Trophy, Star, Book } from 'lucide-react';
import Card from '../components/common/Card';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';
import { mockProfile } from '../data/mockData';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Profile Card */}
      <Card padding="p-0" className="overflow-hidden">
        <div className="h-48 gradient-bg" />
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end mb-4">
            <div className="-mt-16 rounded-full p-1 bg-white dark:bg-surface-800 relative z-10">
              <Avatar name={mockProfile.fullName} size="2xl" />
            </div>
            <div className="flex gap-2">
              <Badge variant="success" className="h-8">College Verified</Badge>
              <Badge variant="primary" className="h-8">Portfolio Score: {mockProfile.portfolioScore}</Badge>
            </div>
          </div>
          
          <h1 className="font-heading text-3xl font-bold mb-1">{mockProfile.fullName}</h1>
          <p className="text-lg text-surface-500 mb-4">{mockProfile.course} at {mockProfile.college}</p>
          
          <div className="flex gap-4 text-sm text-surface-600 dark:text-surface-400">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> New Delhi, India</span>
            <span className="flex items-center gap-1"><LinkIcon className="w-4 h-4" /> github.com/aniket</span>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* About */}
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-4">About</h3>
            <p className="text-surface-600 dark:text-surface-300 leading-relaxed">{mockProfile.about}</p>
          </Card>

          {/* Projects */}
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
              <Code className="w-5 h-5" /> Projects
            </h3>
            <div className="space-y-4">
              {mockProfile.projects.map(p => (
                <div key={p.id} className="p-4 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50">
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">{p.title}</h4>
                    <span className="flex items-center gap-1 text-sm text-surface-500"><Star className="w-4 h-4" /> {p.stars}</span>
                  </div>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mb-3">{p.description}</p>
                  <div className="flex gap-2">
                    {p.tech.map(t => <Badge key={t} variant="neutral">{t}</Badge>)}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Certificates */}
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
              <Book className="w-5 h-5" /> Certifications
            </h3>
            <div className="space-y-4">
              {mockProfile.certificates.map(c => (
                <div key={c.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                  <div>
                    <h4 className="font-medium text-surface-800 dark:text-surface-200">{c.title}</h4>
                    <p className="text-sm text-surface-500">{c.issuer}</p>
                  </div>
                  <span className="text-sm text-surface-400">{new Date(c.date).getFullYear()}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Skills */}
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {mockProfile.skills.map(s => <Badge key={s} variant="accent">{s}</Badge>)}
            </div>
          </Card>

          {/* Achievements */}
          <Card>
            <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5" /> Achievements
            </h3>
            <div className="space-y-4">
              {mockProfile.achievements.map(a => (
                <div key={a.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-100 dark:bg-surface-800 flex items-center justify-center text-xl">
                    {a.icon}
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{a.title}</h4>
                    <p className="text-xs text-surface-500">{a.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
