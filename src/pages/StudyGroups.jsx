import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Plus, Search, MessageSquare } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import SearchBar from '../components/common/SearchBar';
import Badge from '../components/common/Badge';
import { mockStudyGroups } from '../data/mockData';

export default function StudyGroups() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold mb-2">Study Groups</h1>
          <p className="text-surface-500">Collaborate, discuss, and learn together.</p>
        </div>
        <Button icon={Plus}>Create Group</Button>
      </div>

      <div className="max-w-md">
        <SearchBar value={search} onChange={setSearch} placeholder="Search groups by name or subject..." />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockStudyGroups.map(group => (
          <Card key={group.id} className="flex flex-col">
            <div className="flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl gradient-bg-subtle flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary-500" />
                </div>
                <Badge variant={group.isJoined ? 'primary' : 'neutral'}>
                  {group.isJoined ? 'Joined' : group.subject}
                </Badge>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{group.name}</h3>
              <p className="text-sm text-surface-500 mb-4 line-clamp-2">{group.description}</p>
              <div className="flex items-center gap-2 text-sm text-surface-600 dark:text-surface-400 mb-6">
                <Users className="w-4 h-4" />
                <span>{group.members} members</span>
              </div>
            </div>
            {group.isJoined ? (
              <Link to={`/groups/${group.id}`}>
                <Button variant="secondary" className="w-full" icon={MessageSquare}>Open Group</Button>
              </Link>
            ) : (
              <Button variant="outline" className="w-full">Join Group</Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
