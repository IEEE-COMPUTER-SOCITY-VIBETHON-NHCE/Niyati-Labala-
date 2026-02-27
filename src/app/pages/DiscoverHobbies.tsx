import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, TrendingUp, Filter, Grid, List, Users, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { hobbies, Hobby } from '../data/hobbies';
import { useJoinedHobbies } from '../hooks/useHobbies';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';

export default function DiscoverHobbies() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { toggleHobby, isJoined } = useJoinedHobbies();

  const categories = [
    { id: 'all', label: 'All Hobbies', icon: Grid },
    { id: 'creative', label: 'Creative', icon: Sparkles },
    { id: 'fitness', label: 'Fitness', icon: TrendingUp },
    { id: 'tech', label: 'Tech', icon: Grid },
    { id: 'social', label: 'Social', icon: Users },
    { id: 'academic', label: 'Academic', icon: Filter },
  ];

  const filteredHobbies = hobbies.filter((hobby) => {
    const matchesSearch = hobby.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         hobby.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || hobby.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleJoinHobby = (hobbyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleHobby(hobbyId);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-[#1E3A8A]">Discover Hobbies</h1>
              <p className="text-muted-foreground">Find your passion and connect with like-minded students</p>
            </div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 space-y-4"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Search hobbies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 bg-white border-border shadow-sm"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className="h-12 w-12"
              >
                <Grid size={20} />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
                className="h-12 w-12"
              >
                <List size={20} />
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 whitespace-nowrap ${
                    selectedCategory === cat.id 
                      ? 'bg-gradient-to-r from-[#1E3A8A] to-[#6366F1] text-white' 
                      : ''
                  }`}
                >
                  <Icon size={16} />
                  {cat.label}
                </Button>
              );
            })}
          </div>
        </motion.div>

        {/* Trending Section */}
        {selectedCategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-orange-500" size={20} />
              <h2 className="text-[#1E3A8A]">Trending This Week</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {hobbies.filter(h => h.trending).map((hobby) => (
                <Card
                  key={hobby.id}
                  className="min-w-[280px] cursor-pointer hover:shadow-lg transition-all border-2 hover:border-accent"
                  onClick={() => navigate(`/hobbies/${hobby.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${hobby.gradient} flex items-center justify-center text-3xl shadow-md`}>
                        {hobby.emoji}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-[#1E3A8A] mb-1">{hobby.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{hobby.description}</p>
                        <div className="flex items-center gap-2">
                          <Users size={14} className="text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{hobby.memberCount.toLocaleString()} members</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Hobbies Grid/List */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'space-y-4'
          }
        >
          {filteredHobbies.map((hobby) => (
            <motion.div key={hobby.id} variants={item}>
              <HobbyCard
                hobby={hobby}
                viewMode={viewMode}
                isJoined={isJoined(hobby.id)}
                onJoin={(e) => handleJoinHobby(hobby.id, e)}
                onClick={() => navigate(`/hobbies/${hobby.id}`)}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredHobbies.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-[#1E3A8A] mb-2">No hobbies found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

interface HobbyCardProps {
  hobby: Hobby;
  viewMode: 'grid' | 'list';
  isJoined: boolean;
  onJoin: (e: React.MouseEvent) => void;
  onClick: () => void;
}

function HobbyCard({ hobby, viewMode, isJoined, onJoin, onClick }: HobbyCardProps) {
  if (viewMode === 'list') {
    return (
      <Card
        className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-accent group"
        onClick={onClick}
      >
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${hobby.gradient} flex items-center justify-center text-3xl shadow-md group-hover:scale-110 transition-transform`}>
              {hobby.emoji}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-[#1E3A8A]">{hobby.name}</h3>
                {hobby.trending && (
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-200">
                    <TrendingUp size={12} className="mr-1" />
                    Trending
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-3">{hobby.description}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{hobby.memberCount.toLocaleString()} members</span>
                </div>
                <Badge variant="outline" className="capitalize">{hobby.category}</Badge>
              </div>
            </div>
            <Button
              onClick={onJoin}
              variant={isJoined ? 'outline' : 'default'}
              className={isJoined ? '' : `bg-gradient-to-r ${hobby.gradient} hover:opacity-90 text-white border-0`}
            >
              {isJoined ? 'Joined' : 'Join'}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-accent group overflow-hidden"
      onClick={onClick}
    >
      <div className={`h-32 bg-gradient-to-br ${hobby.gradient} relative`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute bottom-4 left-4 text-6xl">
          {hobby.emoji}
        </div>
        {hobby.trending && (
          <Badge className="absolute top-4 right-4 bg-white/90 text-orange-700 border-orange-200">
            <TrendingUp size={12} className="mr-1" />
            Trending
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="text-[#1E3A8A] mb-2">{hobby.name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{hobby.description}</p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{hobby.memberCount.toLocaleString()}</span>
          </div>
          <Badge variant="outline" className="capitalize text-xs">{hobby.category}</Badge>
        </div>
        <Button
          onClick={onJoin}
          variant={isJoined ? 'outline' : 'default'}
          className={`w-full ${isJoined ? '' : `bg-gradient-to-r ${hobby.gradient} hover:opacity-90 text-white border-0`}`}
        >
          {isJoined ? 'Joined ✓' : 'Join Community'}
        </Button>
      </CardContent>
    </Card>
  );
}