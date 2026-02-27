import { useState } from 'react';
import { Search, Send, Paperclip, Video, Phone, MoreVertical, Users, Calendar as CalendarIcon, FileText, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const conversations = [
  {
    id: 1,
    name: 'Sarah Chen',
    avatar: 'SC',
    lastMessage: 'Sounds good! Let\'s meet tomorrow at 2 PM',
    time: '5m ago',
    unread: 2,
    project: 'Healthcare AI App',
    online: true
  },
  {
    id: 2,
    name: 'Team: ML Research Group',
    avatar: '🤖',
    lastMessage: 'Updated the research paper draft',
    time: '1h ago',
    unread: 0,
    project: 'ML Research',
    isGroup: true,
    online: false
  },
  {
    id: 3,
    name: 'Alex Johnson',
    avatar: 'AJ',
    lastMessage: 'Can you review my code?',
    time: '3h ago',
    unread: 1,
    project: 'Web Dev Project',
    online: true
  },
  {
    id: 4,
    name: 'Priya Sharma',
    avatar: 'PS',
    lastMessage: 'Thanks for the help!',
    time: 'Yesterday',
    unread: 0,
    project: 'Data Analysis',
    online: false
  }
];

const messages = [
  {
    id: 1,
    sender: 'Sarah Chen',
    text: 'Hey! I reviewed the UI mockups you sent. They look amazing! 🎨',
    time: '10:30 AM',
    isOwn: false
  },
  {
    id: 2,
    sender: 'You',
    text: 'Thanks! I spent quite some time on them. What do you think about the color scheme?',
    time: '10:32 AM',
    isOwn: true
  },
  {
    id: 3,
    sender: 'Sarah Chen',
    text: 'I love the blue and indigo combination. Very professional and academic vibes.',
    time: '10:35 AM',
    isOwn: false
  },
  {
    id: 4,
    sender: 'You',
    text: 'Perfect! Should we schedule a meeting to discuss the next steps?',
    time: '10:38 AM',
    isOwn: true
  },
  {
    id: 5,
    sender: 'Sarah Chen',
    text: 'Sounds good! Let\'s meet tomorrow at 2 PM',
    time: '10:40 AM',
    isOwn: false
  }
];

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [messageText, setMessageText] = useState('');

  const handleSend = () => {
    if (messageText.trim()) {
      // Add message logic here
      setMessageText('');
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-background">
      <div className="container mx-auto h-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
          {/* Conversations List */}
          <div className="lg:col-span-1 border-r border-border bg-white">
            {/* Search */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg border-0 focus:ring-2 focus:ring-[#6366F1] outline-none"
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="overflow-y-auto h-[calc(100%-73px)]">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full p-4 border-b border-border hover:bg-muted transition-colors text-left ${
                    selectedConversation.id === conv.id ? 'bg-[#E0E7FF]' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative flex-shrink-0">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white font-semibold">
                        {conv.avatar}
                      </div>
                      {conv.online && (
                        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#10B981] border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-[#1E3A8A] truncate">{conv.name}</h3>
                        <span className="text-xs text-muted-foreground">{conv.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate mb-1">{conv.lastMessage}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="bg-[#F1F5F9] text-[#1E3A8A] text-xs">
                          {conv.project}
                        </Badge>
                        {conv.unread > 0 && (
                          <div className="h-5 w-5 rounded-full bg-[#6366F1] text-white text-xs flex items-center justify-center">
                            {conv.unread}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2 flex flex-col bg-white hidden lg:flex">
            {/* Chat Header */}
            <div className="p-4 border-b border-border bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white font-semibold">
                      {selectedConversation.avatar}
                    </div>
                    {selectedConversation.online && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#10B981] border-2 border-white" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-semibold text-[#1E3A8A]">{selectedConversation.name}</h2>
                    <p className="text-sm text-muted-foreground">{selectedConversation.project}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone size={20} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video size={20} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical size={20} />
                  </Button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="text-xs">
                  <Users size={14} className="mr-1" />
                  Invite to Team
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <CalendarIcon size={14} className="mr-1" />
                  Schedule Meeting
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <FileText size={14} className="mr-1" />
                  Share Resource
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-md ${message.isOwn ? 'order-2' : 'order-1'}`}>
                    {!message.isOwn && (
                      <p className="text-xs text-muted-foreground mb-1 px-1">{message.sender}</p>
                    )}
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.isOwn
                          ? 'bg-[#1E3A8A] text-white rounded-br-sm'
                          : 'bg-white border border-border rounded-bl-sm'
                      }`}
                    >
                      <p className={message.isOwn ? 'text-white' : 'text-foreground'}>
                        {message.text}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 px-1">{message.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border bg-white">
              <div className="flex items-end gap-2">
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Paperclip size={20} />
                </Button>
                <div className="flex-1 bg-muted rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#6366F1]">
                  <textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type a message..."
                    rows={1}
                    className="w-full bg-transparent border-0 outline-none resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                  />
                </div>
                <Button
                  onClick={handleSend}
                  className="flex-shrink-0 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90"
                  size="icon"
                >
                  <Send size={20} />
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile View Message */}
          <div className="lg:hidden flex items-center justify-center p-8 text-center">
            <div>
              <MessageCircle className="mx-auto mb-4 text-muted-foreground" size={48} />
              <p className="text-muted-foreground">Select a conversation to start chatting</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}