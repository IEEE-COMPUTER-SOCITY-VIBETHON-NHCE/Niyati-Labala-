import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft,
  Users,
  Calendar,
  MessageCircle,
  Image as ImageIcon,
  Video,
  Send,
  Heart,
  MessageSquare,
  Share2,
  Smile,
  Hash,
  Plus,
  MapPin,
  Clock,
  Search,
  Sparkles,
  UserPlus,
  MoreVertical,
  Bookmark,
} from 'lucide-react';
import { motion } from 'motion/react';
import { hobbies, Member, Post, ChatMessage, HobbyEvent } from '../data/hobbies';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { ScrollArea } from '../components/ui/scroll-area';
import { Separator } from '../components/ui/separator';

export default function HobbyCommunity() {
  const { hobbyId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('feed');
  const [selectedChannel, setSelectedChannel] = useState('general');

  const hobby = hobbies.find((h) => h.id === hobbyId);

  if (!hobby) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-[#1E3A8A] mb-2">Hobby not found</h2>
          <Button onClick={() => navigate('/hobbies')}>Back to Hobbies</Button>
        </div>
      </div>
    );
  }

  const channels = [
    { id: 'general', name: 'general', icon: Hash, description: 'General discussion' },
    { id: 'beginner-help', name: 'beginner-help', icon: Users, description: 'Ask for help' },
    { id: 'showcase', name: 'showcase', icon: Sparkles, description: 'Share your work' },
    { id: 'events', name: 'events', icon: Calendar, description: 'Upcoming events' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <div className={`bg-gradient-to-r ${hobby.gradient} text-white`}>
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/hobbies')}
            className="text-white hover:bg-white/20 mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Hobbies
          </Button>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="h-24 w-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-6xl shadow-xl">
              {hobby.emoji}
            </div>
            <div className="flex-1">
              <h1 className="text-white mb-2">{hobby.name} Community</h1>
              <p className="text-white/90 mb-4">{hobby.description}</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Users size={18} />
                  <span>{hobby.memberCount.toLocaleString()} members</span>
                </div>
                <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                  {hobby.category}
                </Badge>
              </div>
            </div>
            <Button className="bg-white text-[#1E3A8A] hover:bg-white/90">
              <UserPlus size={18} className="mr-2" />
              Invite Friends
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto bg-white border border-border mb-6">
            <TabsTrigger value="feed" className="flex items-center gap-2">
              <ImageIcon size={18} />
              Feed
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle size={18} />
              Chat
            </TabsTrigger>
            <TabsTrigger value="members" className="flex items-center gap-2">
              <Users size={18} />
              Members
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center gap-2">
              <Calendar size={18} />
              Events
            </TabsTrigger>
          </TabsList>

          <TabsContent value="feed">
            <FeedTab hobby={hobby} />
          </TabsContent>

          <TabsContent value="chat">
            <ChatTab hobby={hobby} channels={channels} selectedChannel={selectedChannel} setSelectedChannel={setSelectedChannel} />
          </TabsContent>

          <TabsContent value="members">
            <MembersTab hobby={hobby} />
          </TabsContent>

          <TabsContent value="events">
            <EventsTab hobby={hobby} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Feed Tab Component
function FeedTab({ hobby }: { hobby: any }) {
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState<Post[]>(mockPosts);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 } 
        : post
    ));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {/* Create Post */}
        <Card className="border-2">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className={`bg-gradient-to-br ${hobby.gradient} text-white`}>
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <Textarea
                  placeholder={`Share your ${hobby.name.toLowerCase()} creations...`}
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  className="mb-3 min-h-[100px] resize-none"
                />
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <ImageIcon size={16} className="mr-2" />
                      Photo
                    </Button>
                    <Button variant="outline" size="sm">
                      <Video size={16} className="mr-2" />
                      Video
                    </Button>
                  </div>
                  <Button className={`bg-gradient-to-r ${hobby.gradient} text-white border-0`}>
                    <Send size={16} className="mr-2" />
                    Post
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Posts Feed */}
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PostCard post={post} hobby={hobby} onLike={handleLike} />
          </motion.div>
        ))}
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Suggested Connections */}
        <Card>
          <CardHeader>
            <h3 className="text-[#1E3A8A]">Similar Interests</h3>
            <p className="text-sm text-muted-foreground">Connect with students who share your passion</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockMembers.slice(0, 3).map((member) => (
              <SuggestedMemberCard key={member.id} member={member} hobby={hobby} />
            ))}
          </CardContent>
        </Card>

        {/* Community Stats */}
        <Card>
          <CardHeader>
            <h3 className="text-[#1E3A8A]">Community Stats</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Posts</span>
              <span className="text-[#1E3A8A]">1,234</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active Today</span>
              <span className="text-[#1E3A8A]">156</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Events This Month</span>
              <span className="text-[#1E3A8A]">8</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Chat Tab Component
function ChatTab({ hobby, channels, selectedChannel, setSelectedChannel }: any) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);

  const currentChannel = channels.find((c: any) => c.id === selectedChannel);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-300px)]">
      {/* Channels Sidebar */}
      <Card className="lg:col-span-1 h-full">
        <CardHeader className="pb-3">
          <h3 className="text-[#1E3A8A]">Channels</h3>
        </CardHeader>
        <CardContent className="space-y-1">
          {channels.map((channel: any) => {
            const Icon = channel.icon;
            return (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  selectedChannel === channel.id
                    ? `bg-gradient-to-r ${hobby.gradient} text-white`
                    : 'hover:bg-muted text-muted-foreground'
                }`}
              >
                <Icon size={18} />
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium">{channel.name}</div>
                  <div className={`text-xs ${selectedChannel === channel.id ? 'text-white/80' : 'text-muted-foreground'}`}>
                    {channel.description}
                  </div>
                </div>
              </button>
            );
          })}
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="lg:col-span-3 h-full flex flex-col">
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center gap-3">
            {currentChannel && <currentChannel.icon size={20} className="text-[#1E3A8A]" />}
            <div>
              <h3 className="text-[#1E3A8A]">#{currentChannel?.name}</h3>
              <p className="text-sm text-muted-foreground">{currentChannel?.description}</p>
            </div>
          </div>
        </CardHeader>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages
              .filter((msg) => msg.channelId === selectedChannel)
              .map((msg) => (
                <ChatMessageCard key={msg.id} message={msg} />
              ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              placeholder={`Message #${currentChannel?.name}...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && message.trim()) {
                  setMessage('');
                }
              }}
            />
            <Button size="icon" className={`bg-gradient-to-r ${hobby.gradient} text-white border-0`}>
              <Send size={18} />
            </Button>
            <Button size="icon" variant="outline">
              <Smile size={18} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Members Tab Component
function MembersTab({ hobby }: { hobby: any }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [members] = useState<Member[]>(mockMembers);

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.major.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#1E3A8A]">All Members ({members.length})</h3>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  placeholder="Search members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredMembers.map((member) => (
              <MemberCard key={member.id} member={member} hobby={hobby} />
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <h3 className="text-[#1E3A8A]">Suggested Connections</h3>
            <p className="text-sm text-muted-foreground">Students with similar hobbies</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockMembers.slice(0, 4).map((member) => (
              <SuggestedMemberCard key={member.id} member={member} hobby={hobby} />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Events Tab Component
function EventsTab({ hobby }: { hobby: any }) {
  const [events] = useState<HobbyEvent[]>(mockEvents);
  const [showCreateEvent, setShowCreateEvent] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[#1E3A8A]">Upcoming Events</h2>
          <Button
            onClick={() => setShowCreateEvent(!showCreateEvent)}
            className={`bg-gradient-to-r ${hobby.gradient} text-white border-0`}
          >
            <Plus size={18} className="mr-2" />
            Create Event
          </Button>
        </div>

        {showCreateEvent && (
          <Card className="border-2">
            <CardHeader>
              <h3 className="text-[#1E3A8A]">Create New Event</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Event title" />
              <Textarea placeholder="Event description" className="min-h-[100px]" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input type="date" />
                <Input type="time" />
              </div>
              <Input placeholder="Location" />
              <Input type="number" placeholder="Max attendees (optional)" />
              <div className="flex gap-2">
                <Button className={`flex-1 bg-gradient-to-r ${hobby.gradient} text-white border-0`}>
                  Create Event
                </Button>
                <Button variant="outline" onClick={() => setShowCreateEvent(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <EventCard event={event} hobby={hobby} />
          </motion.div>
        ))}
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <h3 className="text-[#1E3A8A]">Calendar</h3>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Calendar size={48} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">Calendar view coming soon</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-[#1E3A8A]">Past Events</h3>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-sm text-muted-foreground">Workshop: Beginner Basics</div>
            <div className="text-xs text-muted-foreground">Feb 15, 2026 • 45 attended</div>
            <Separator className="my-2" />
            <div className="text-sm text-muted-foreground">Meetup: Coffee & Create</div>
            <div className="text-xs text-muted-foreground">Feb 10, 2026 • 32 attended</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Helper Components
function PostCard({ post, hobby, onLike }: { post: Post; hobby: any; onLike: (id: string) => void }) {
  const [showComments, setShowComments] = useState(false);

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3 mb-4">
          <Avatar>
            <AvatarFallback className={`bg-gradient-to-br ${hobby.gradient} text-white`}>
              {post.authorName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[#1E3A8A]">{post.authorName}</div>
                <div className="text-xs text-muted-foreground">{formatTimeAgo(post.timestamp)}</div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical size={18} />
              </Button>
            </div>
          </div>
        </div>

        <p className="mb-4">{post.content}</p>

        {post.media && (
          <div className="mb-4 rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
            <ImageIcon size={48} className="text-muted-foreground" />
          </div>
        )}

        {post.tags && (
          <div className="flex gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">#{tag}</Badge>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4 pt-3 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onLike(post.id)}
            className="flex items-center gap-2 hover:text-red-500"
          >
            <Heart size={18} />
            <span>{post.likes}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2"
          >
            <MessageSquare size={18} />
            <span>{post.comments.length}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <Share2 size={18} />
          </Button>
          <Button variant="ghost" size="sm" className="ml-auto">
            <Bookmark size={18} />
          </Button>
        </div>

        {showComments && post.comments.length > 0 && (
          <div className="mt-4 pt-4 border-t space-y-3">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-muted text-xs">
                    {comment.authorName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="bg-muted rounded-lg p-3">
                    <div className="text-sm text-[#1E3A8A] mb-1">{comment.authorName}</div>
                    <p className="text-sm">{comment.content}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span>{formatTimeAgo(comment.timestamp)}</span>
                    <button className="hover:text-foreground">Like</button>
                    <button className="hover:text-foreground">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ChatMessageCard({ message }: { message: ChatMessage }) {
  return (
    <div className="flex gap-3 group hover:bg-muted/30 p-2 rounded-lg transition-colors">
      <Avatar className="h-10 w-10">
        <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
          {message.authorName.split(' ').map(n => n[0]).join('')}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-[#1E3A8A] text-sm">{message.authorName}</span>
          <span className="text-xs text-muted-foreground">{formatTimeAgo(message.timestamp)}</span>
        </div>
        <p className="text-sm">{message.content}</p>
        {message.reactions && message.reactions.length > 0 && (
          <div className="flex gap-1 mt-2">
            {message.reactions.map((reaction, idx) => (
              <Badge
                key={idx}
                variant="secondary"
                className="text-xs px-2 py-0 cursor-pointer hover:bg-secondary/80"
              >
                {reaction.emoji} {reaction.count}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MemberCard({ member, hobby }: { member: Member; hobby: any }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg border hover:border-accent transition-colors">
      <Avatar className="h-12 w-12">
        <AvatarFallback className={`bg-gradient-to-br ${hobby.gradient} text-white`}>
          {member.name.split(' ').map(n => n[0]).join('')}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-[#1E3A8A]">{member.name}</h4>
          {member.online && (
            <div className="h-2 w-2 rounded-full bg-green-500" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">{member.major} • {member.year}</p>
        <div className="flex gap-1 mt-2">
          {member.hobbies.slice(0, 3).map((h) => (
            <Badge key={h} variant="secondary" className="text-xs">{h}</Badge>
          ))}
        </div>
      </div>
      <Button variant="outline" size="sm">
        <UserPlus size={16} className="mr-2" />
        Connect
      </Button>
    </div>
  );
}

function SuggestedMemberCard({ member, hobby }: { member: Member; hobby: any }) {
  const matchingHobbies = member.hobbies.filter(h => h !== hobby.id).slice(0, 2);

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg border hover:border-accent transition-colors">
      <Avatar className="h-10 w-10">
        <AvatarFallback className={`bg-gradient-to-br ${hobby.gradient} text-white`}>
          {member.name.split(' ').map(n => n[0]).join('')}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm text-[#1E3A8A] truncate">{member.name}</h4>
        <p className="text-xs text-muted-foreground mb-2">{member.major}</p>
        {matchingHobbies.length > 0 && (
          <div className="flex gap-1">
            {matchingHobbies.map((h) => (
              <Badge key={h} variant="secondary" className="text-xs">{h}</Badge>
            ))}
          </div>
        )}
      </div>
      <Button size="sm" variant="outline" className="shrink-0">
        <UserPlus size={14} />
      </Button>
    </div>
  );
}

function EventCard({ event, hobby }: { event: HobbyEvent; hobby: any }) {
  const attendancePercentage = event.maxAttendees 
    ? (event.attendees / event.maxAttendees) * 100 
    : 0;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className={`h-32 bg-gradient-to-r ${hobby.gradient} relative`}>
        <div className="absolute inset-0 bg-black/20" />
      </div>
      <CardContent className="p-4">
        <h3 className="text-[#1E3A8A] mb-2">{event.title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Clock size={16} className="text-muted-foreground" />
            <span>{event.date.toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'short', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-muted-foreground" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users size={16} className="text-muted-foreground" />
            <span>
              {event.attendees} attending
              {event.maxAttendees && ` / ${event.maxAttendees} max`}
            </span>
          </div>
        </div>

        {event.maxAttendees && (
          <div className="mb-4">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${hobby.gradient}`}
                style={{ width: `${Math.min(attendancePercentage, 100)}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <Button className={`flex-1 bg-gradient-to-r ${hobby.gradient} text-white border-0`}>
            Join Event
          </Button>
          <Button variant="outline">
            Share
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Utility function
function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

// Mock Data
const mockPosts: Post[] = [
  {
    id: '1',
    authorId: '1',
    authorName: 'Sarah Chen',
    authorAvatar: 'SC',
    content: 'Just finished this cozy blanket! Took me about 2 weeks but so worth it. Love how the colors turned out! 🧶✨',
    timestamp: new Date(Date.now() - 3600000),
    likes: 42,
    comments: [
      {
        id: 'c1',
        authorId: '2',
        authorName: 'Mike Johnson',
        authorAvatar: 'MJ',
        content: 'This looks amazing! What stitch did you use?',
        timestamp: new Date(Date.now() - 1800000),
        likes: 5,
      },
    ],
    tags: ['beginner', 'blanket', 'cozy'],
    media: { type: 'image', url: '' },
  },
  {
    id: '2',
    authorId: '3',
    authorName: 'Alex Kim',
    authorAvatar: 'AK',
    content: 'Tips for beginners: Start with a simple scarf pattern and don\'t worry about tension too much at first. Practice makes perfect!',
    timestamp: new Date(Date.now() - 7200000),
    likes: 67,
    comments: [],
    tags: ['tips', 'beginner'],
  },
];

const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    channelId: 'general',
    authorId: '1',
    authorName: 'Emily Rodriguez',
    authorAvatar: 'ER',
    content: 'Hey everyone! Just joined this community. Excited to learn and share! 👋',
    timestamp: new Date(Date.now() - 300000),
    reactions: [{ emoji: '👋', count: 5, userReacted: false }],
  },
  {
    id: '2',
    channelId: 'general',
    authorId: '2',
    authorName: 'David Park',
    authorAvatar: 'DP',
    content: 'Welcome! Feel free to ask any questions in #beginner-help',
    timestamp: new Date(Date.now() - 240000),
    reactions: [{ emoji: '❤️', count: 3, userReacted: true }],
  },
  {
    id: '3',
    channelId: 'beginner-help',
    authorId: '3',
    authorName: 'Jessica Taylor',
    authorAvatar: 'JT',
    content: 'Can someone help me understand chain stitches? I keep losing count!',
    timestamp: new Date(Date.now() - 180000),
  },
  {
    id: '4',
    channelId: 'showcase',
    authorId: '4',
    authorName: 'Ryan Martinez',
    authorAvatar: 'RM',
    content: 'Check out my latest creation! Posted in the feed 📸',
    timestamp: new Date(Date.now() - 120000),
    reactions: [
      { emoji: '🔥', count: 8, userReacted: false },
      { emoji: '😍', count: 6, userReacted: false },
    ],
  },
];

const mockMembers: Member[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'SC',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'Love creating handmade items in my free time!',
    hobbies: ['crocheting', 'reading', 'music'],
    joinedDate: new Date('2024-01-15'),
    online: true,
  },
  {
    id: '2',
    name: 'Mike Johnson',
    avatar: 'MJ',
    major: 'Business',
    year: 'Senior',
    bio: 'Beginner but eager to learn!',
    hobbies: ['crocheting', 'gaming', 'fitness'],
    joinedDate: new Date('2024-02-01'),
    online: false,
  },
  {
    id: '3',
    name: 'Alex Kim',
    avatar: 'AK',
    major: 'Art & Design',
    year: 'Sophomore',
    bio: 'Teaching and sharing patterns',
    hobbies: ['crocheting', 'art', 'photography'],
    joinedDate: new Date('2023-09-10'),
    online: true,
  },
  {
    id: '4',
    name: 'Emily Rodriguez',
    avatar: 'ER',
    major: 'Engineering',
    year: 'Freshman',
    bio: 'Just starting my crocheting journey!',
    hobbies: ['crocheting', 'coding', 'yoga'],
    joinedDate: new Date('2024-02-20'),
    online: true,
  },
];

const mockEvents: HobbyEvent[] = [
  {
    id: '1',
    hobbyId: 'crocheting',
    title: 'Beginner Workshop: Learn the Basics',
    description: 'Perfect for newcomers! We\'ll cover basic stitches and start a simple project together.',
    date: new Date('2026-03-05T14:00:00'),
    location: 'Student Center Room 301',
    organizer: 'Sarah Chen',
    attendees: 18,
    maxAttendees: 25,
  },
  {
    id: '2',
    hobbyId: 'crocheting',
    title: 'Coffee & Crochet Meetup',
    description: 'Casual meetup to work on projects together and chat. Bring your current WIP!',
    date: new Date('2026-03-08T16:00:00'),
    location: 'Campus Coffee Shop',
    organizer: 'Alex Kim',
    attendees: 12,
  },
  {
    id: '3',
    hobbyId: 'crocheting',
    title: 'Advanced Techniques: Amigurumi',
    description: 'Learn to create adorable stuffed animals and characters. Intermediate level.',
    date: new Date('2026-03-15T15:00:00'),
    location: 'Art Building Studio 2',
    organizer: 'Emily Rodriguez',
    attendees: 8,
    maxAttendees: 15,
  },
];
