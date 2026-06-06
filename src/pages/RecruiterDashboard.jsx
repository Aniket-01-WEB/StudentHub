import { useState } from 'react';
import { Search, Filter, Mail, Award, CheckCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import SearchBar from '../components/common/SearchBar';
import Avatar from '../components/common/Avatar';
import { mockStudents } from '../data/mockData';

export default function RecruiterDashboard() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold mb-2">Talent Discovery</h1>
        <p className="text-surface-500">Find and connect with verified top student talent across India.</p>
      </div>

      <Card className="flex flex-col md:flex-row gap-4 items-center p-4">
        <div className="flex-1 w-full relative">
          <SearchBar value={search} onChange={setSearch} placeholder="Search skills, roles, or colleges..." />
        </div>
        <div className="w-full md:w-auto flex gap-2">
          <Button variant="outline" icon={Filter}>Filters</Button>
          <Button>Search Talent</Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockStudents.map(student => (
          <Card key={student.id} className="flex flex-col">
            <div className="flex-1">
              <div className="flex justify-between items-start mb-4">
                <Avatar name={student.name} size="lg" />
                <div className="flex flex-col items-end gap-1">
                  <Badge variant="primary" icon={Award}>Score: {student.portfolioScore}</Badge>
                  {student.verified && <Badge variant="success" icon={CheckCircle}>Verified</Badge>}
                </div>
              </div>
              <h3 className="font-heading font-semibold text-lg">{student.name}</h3>
              <p className="text-sm text-surface-500 mb-4">{student.course} @ {student.college}</p>
              
              <div className="mb-6">
                <p className="text-xs font-semibold text-surface-400 mb-2 uppercase tracking-wider">Top Skills</p>
                <div className="flex flex-wrap gap-2">
                  {student.skills.map(skill => <Badge key={skill} variant="neutral">{skill}</Badge>)}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-surface-200 dark:border-surface-700">
              <Button variant="outline" size="sm">View Portfolio</Button>
              <Button size="sm" icon={Mail}>Contact</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
