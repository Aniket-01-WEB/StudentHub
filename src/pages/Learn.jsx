import { useState } from 'react';
import { BookOpen, Video, Code, Bot, Search, Heart, Download, Play, MessageSquare, Send } from 'lucide-react';
import Tabs from '../components/common/Tabs';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import SearchBar from '../components/common/SearchBar';
import { mockNotes, mockVideos, mockCodingTutorials, mockAIChatMessages } from '../data/mockData';

export default function Learn() {
  const [search, setSearch] = useState('');

  const NotesTab = () => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {mockNotes.map(note => (
        <Card key={note.id} className="flex flex-col">
          <div className="flex-1">
            <Badge variant="primary" className="mb-3">{note.category}</Badge>
            <h3 className="font-heading font-semibold text-lg mb-2">{note.title}</h3>
            <div className="flex items-center gap-2 mb-4">
              <Avatar name={note.creator} size="sm" />
              <span className="text-sm text-surface-500">{note.creator}</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-surface-200 dark:border-surface-700">
            <div className="flex gap-4 text-sm text-surface-500">
              <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {note.likes}</span>
              <span className="flex items-center gap-1"><Download className="w-4 h-4" /> {note.downloads}</span>
            </div>
            <Button variant="ghost" size="sm" icon={Download}>Get</Button>
          </div>
        </Card>
      ))}
    </div>
  );

  const VideosTab = () => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {mockVideos.map(video => (
        <Card key={video.id} padding="p-0" className="overflow-hidden group cursor-pointer">
          <div className="aspect-video bg-surface-200 dark:bg-surface-800 relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center pl-1">
                <Play className="w-6 h-6" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
              {video.duration}
            </div>
          </div>
          <div className="p-5">
            <h3 className="font-heading font-semibold mb-2 line-clamp-1">{video.title}</h3>
            <p className="text-sm text-surface-500 mb-3">{video.creator}</p>
            <div className="flex justify-between text-xs text-surface-400">
              <span>{video.views.toLocaleString()} views</span>
              <span>{video.likes} likes</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const CodingTab = () => (
    <div className="grid lg:grid-cols-2 gap-6">
      {mockCodingTutorials.map(tutorial => (
        <Card key={tutorial.id} className="flex gap-5">
          <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
            <Code className="w-8 h-8 text-primary-500" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-heading font-semibold text-lg">{tutorial.title}</h3>
              <Badge variant={tutorial.difficulty === 'Beginner' ? 'success' : tutorial.difficulty === 'Intermediate' ? 'warning' : 'danger'}>
                {tutorial.difficulty}
              </Badge>
            </div>
            <p className="text-sm text-surface-500 mb-3">by {tutorial.creator}</p>
            <div className="flex items-center gap-3">
              <Badge variant="neutral">{tutorial.language}</Badge>
              <Badge variant="neutral">{tutorial.category}</Badge>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const AIAssistantTab = () => {
    const [msg, setMsg] = useState('');
    return (
      <div className="max-w-4xl mx-auto glass-card h-[600px] flex flex-col overflow-hidden">
        <div className="p-4 border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-heading font-semibold">AI Study Assistant</h3>
            <p className="text-xs text-surface-500">Ask any concept, get simple explanations</p>
          </div>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-white dark:bg-surface-800">
          {mockAIChatMessages.map(m => (
            <div key={m.id} className={`flex gap-4 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-surface-200 dark:bg-surface-700' : 'gradient-bg'}`}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-white" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-primary-500 text-white rounded-tr-none' : 'bg-surface-100 dark:bg-surface-700 rounded-tl-none'}`}>
                {m.content}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 flex gap-2">
          <input 
            type="text" 
            placeholder="Ask a question..." 
            className="flex-1 input-field !rounded-full"
            value={msg}
            onChange={e => setMsg(e.target.value)}
          />
          <Button className="!rounded-full !p-3 aspect-square" icon={Send} />
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'notes', label: 'Study Notes', icon: BookOpen, content: <NotesTab /> },
    { id: 'videos', label: 'Video Lectures', icon: Video, content: <VideosTab /> },
    { id: 'coding', label: 'Coding Tutorials', icon: Code, content: <CodingTab /> },
    { id: 'ai', label: 'AI Assistant', icon: Bot, content: <AIAssistantTab /> },
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold mb-2">Learning Hub</h1>
          <p className="text-surface-500">Access premium study materials from top students.</p>
        </div>
        <div className="w-full md:w-72">
          <SearchBar value={search} onChange={setSearch} placeholder="Search courses, notes..." />
        </div>
      </div>

      <Tabs tabs={tabs} />
    </div>
  );
}

import { User } from 'lucide-react';
