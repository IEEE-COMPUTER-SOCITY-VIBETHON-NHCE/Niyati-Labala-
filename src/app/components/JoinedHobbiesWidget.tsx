import { useNavigate } from 'react-router';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useJoinedHobbies } from '../hooks/useHobbies';
import { hobbies } from '../data/hobbies';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function JoinedHobbiesWidget() {
  const navigate = useNavigate();
  const { joinedHobbies } = useJoinedHobbies();

  const joinedHobbiesData = hobbies.filter(h => joinedHobbies.includes(h.id));

  if (joinedHobbiesData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="text-[#1E3A8A]">My Hobbies</h3>
            <Sparkles className="text-purple-500" size={20} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-4xl mb-3">🎨</div>
            <p className="text-sm text-muted-foreground mb-4">
              Discover hobby communities and connect with students who share your interests!
            </p>
            <Button
              onClick={() => navigate('/hobbies')}
              className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white border-0"
            >
              Explore Hobbies
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-[#1E3A8A]">My Hobbies</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/hobbies')}
            className="text-[#6366F1]"
          >
            View All
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {joinedHobbiesData.slice(0, 4).map((hobby) => (
          <div
            key={hobby.id}
            onClick={() => navigate(`/hobbies/${hobby.id}`)}
            className="flex items-center gap-3 p-3 rounded-lg border hover:border-accent transition-colors cursor-pointer group"
          >
            <div
              className={`h-12 w-12 rounded-xl bg-gradient-to-br ${hobby.gradient} flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}
            >
              {hobby.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm text-[#1E3A8A] mb-1">{hobby.name}</h4>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {hobby.memberCount.toLocaleString()} members
                </Badge>
                {hobby.trending && (
                  <Badge className="text-xs bg-orange-100 text-orange-700 border-orange-200">
                    Trending
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ))}
        {joinedHobbiesData.length > 4 && (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate('/hobbies')}
          >
            View {joinedHobbiesData.length - 4} more
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
