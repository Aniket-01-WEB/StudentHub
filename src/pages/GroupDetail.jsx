import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, Video, Send, Settings, MoreVertical } from 'lucide-react';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import { mockGroupMessages, mockStudyGroups } from '../data/mockData';

export default function GroupDetail() {
  const { id } = useParams();
  const group = mockStudyGroups.find(g => g.id === id) || mockStudyGroups[0];
  const [msg, setMsg] = useState('');

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link to="/groups" className="p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-heading text-2xl font-bold flex items-center gap-2">
              {group.name}
            </h1>
            <p className="text-sm text-surface-500 flex items-center gap-2">
              <Users className="w-4 h-4" /> {group.members} members
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={Video}>Live Room</Button>
          <button className="p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-xl transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 glass-card overflow-hidden flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {mockGroupMessages.map(m => (
            <div key={m.id} className="flex gap-4">
              <Avatar name={m.user} size="md" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-surface-800 dark:text-surface-200">{m.user}</span>
                  <span className="text-xs text-surface-400">{m.time}</span>
                </div>
                <div className="bg-surface-100 dark:bg-surface-800 p-3 rounded-2xl rounded-tl-none text-sm text-surface-700 dark:text-surface-300">
                  {m.message}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 flex gap-2">
          <input 
            type="text" 
            placeholder="Message the group..." 
            className="flex-1 input-field !rounded-full bg-surface-50 dark:bg-surface-800"
            value={msg}
            onChange={e => setMsg(e.target.value)}
          />
          <Button className="!rounded-full !p-3 aspect-square" icon={Send} />
        </div>
      </div>
    </div>
  );
}
