import { useState } from 'react';
import { X, Heart, Info, MapPin, Clock, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { motion, useMotionValue, useTransform } from 'motion/react';

const profiles = [
  {
    id: 1,
    name: 'Alex Thompson',
    branch: 'Computer Science',
    year: '3rd Year',
    skills: ['React', 'Node.js', 'MongoDB', 'UI/UX'],
    interests: ['Web Development', 'Startup Ideas'],
    goal: 'Looking for hackathon team',
    availability: 'Available for Collaboration',
    score: 94,
    avatar: 'AT',
    color: 'from-blue-500 to-purple-500'
  },
  {
    id: 2,
    name: 'Zara Khan',
    branch: 'Data Science',
    year: '4th Year',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Analytics'],
    interests: ['AI', 'Research Projects'],
    goal: 'Research collaboration',
    availability: 'Available Evenings Only',
    score: 89,
    avatar: 'ZK',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 3,
    name: 'David Lee',
    branch: 'Information Technology',
    year: '2nd Year',
    skills: ['Flutter', 'Firebase', 'UI/UX', 'Figma'],
    interests: ['Mobile Apps', 'EdTech'],
    goal: 'Building mobile applications',
    availability: 'Available for Collaboration',
    score: 87,
    avatar: 'DL',
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 4,
    name: 'Maya Patel',
    branch: 'Electronics',
    year: '3rd Year',
    skills: ['IoT', 'Arduino', 'Python', 'Embedded Systems'],
    interests: ['Robotics', 'IoT'],
    goal: 'Hardware + Software projects',
    availability: 'Weekends Only',
    score: 92,
    avatar: 'MP',
    color: 'from-orange-500 to-red-500'
  }
];

export default function Discovery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<typeof profiles[0] | null>(null);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      // Simulate a match (in real app, this would check if mutual)
      const shouldMatch = Math.random() > 0.5; // 50% chance for demo
      if (shouldMatch) {
        setMatchedProfile(profiles[currentIndex]);
        setShowMatch(true);
        setTimeout(() => {
          setShowMatch(false);
          setCurrentIndex((prev) => (prev + 1) % profiles.length);
        }, 2500);
      } else {
        setCurrentIndex((prev) => (prev + 1) % profiles.length);
      }
    } else {
      setCurrentIndex((prev) => (prev + 1) % profiles.length);
    }
  };

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen bg-background relative">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl text-[#1E3A8A] mb-2">Discover Collaborators</h1>
          <p className="text-muted-foreground">Swipe right to connect, left to skip</p>
        </div>

        {/* Swipe Card Container */}
        <div className="max-w-md mx-auto relative" style={{ height: '600px' }}>
          {/* Show next card in background */}
          {profiles[(currentIndex + 1) % profiles.length] && (
            <div className="absolute inset-0 mt-4">
              <div className="bg-white rounded-2xl shadow-lg border border-border h-full opacity-50 scale-95 transform" />
            </div>
          )}

          {/* Current Card */}
          <SwipeCard
            profile={currentProfile}
            onSwipe={handleSwipe}
          />

          {/* Action Buttons */}
          <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 flex gap-6">
            <button
              onClick={() => handleSwipe('left')}
              className="h-16 w-16 rounded-full bg-white border-2 border-border shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            >
              <X className="text-[#EF4444]" size={32} />
            </button>
            <button
              onClick={() => handleSwipe('right')}
              className="h-20 w-20 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            >
              <Heart className="text-white" size={36} />
            </button>
          </div>
        </div>

        {/* Tips */}
        <div className="max-w-md mx-auto mt-32 grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-[#E0E7FF] flex items-center justify-center mx-auto mb-2">
              <Info className="text-[#1E3A8A]" size={20} />
            </div>
            <p className="text-sm text-muted-foreground">View Details</p>
          </div>
          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-2">
              <X className="text-[#EF4444]" size={20} />
            </div>
            <p className="text-sm text-muted-foreground">Skip</p>
          </div>
          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
              <Heart className="text-[#10B981]" size={20} />
            </div>
            <p className="text-sm text-muted-foreground">Connect</p>
          </div>
        </div>
      </div>

      {/* Match Success Modal */}
      {showMatch && matchedProfile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
          >
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#10B981] to-[#34D399] flex items-center justify-center mx-auto mb-4">
              <Heart className="text-white" size={40} />
            </div>
            <h2 className="text-2xl text-[#1E3A8A] mb-2">It's a Match!</h2>
            <p className="text-muted-foreground mb-6">
              You and {matchedProfile.name} both want to collaborate!
            </p>
            <div className="flex gap-4 justify-center mb-6">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white font-semibold">
                JD
              </div>
              <div className="flex items-center">
                <Heart className="text-[#10B981]" size={24} />
              </div>
              <div className={`h-16 w-16 rounded-full bg-gradient-to-br ${matchedProfile.color} flex items-center justify-center text-white font-semibold`}>
                {matchedProfile.avatar}
              </div>
            </div>
            <Button className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
              Send Message
            </Button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function SwipeCard({ profile, onSwipe }: { profile: typeof profiles[0], onSwipe: (dir: 'left' | 'right') => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    if (Math.abs(info.offset.x) > 100) {
      onSwipe(info.offset.x > 0 ? 'right' : 'left');
      x.set(0); // Reset position
    } else {
      x.set(0);
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate, opacity }}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
    >
      <div className="bg-white rounded-2xl shadow-xl border border-border h-full overflow-hidden">
        {/* Header with gradient */}
        <div className={`h-32 bg-gradient-to-br ${profile.color} relative`}>
          <div className="absolute -bottom-12 left-6">
            <div className="h-24 w-24 rounded-2xl bg-white shadow-lg flex items-center justify-center text-3xl font-semibold text-[#1E3A8A]">
              {profile.avatar}
            </div>
          </div>
          <div className="absolute top-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
              <Award className="text-[#F59E0B]" size={16} />
              <span className="font-semibold text-[#1E3A8A]">{profile.score}%</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pt-16">
          <div className="mb-4">
            <h2 className="text-2xl text-[#1E3A8A] mb-1">{profile.name}</h2>
            <p className="text-muted-foreground">{profile.branch} • {profile.year}</p>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2 mb-4 p-3 bg-[#E0E7FF] rounded-lg">
            <Clock className="text-[#1E3A8A]" size={18} />
            <span className="text-sm text-[#1E3A8A] font-medium">{profile.availability}</span>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#1E3A8A] mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="bg-[#F1F5F9] text-[#1E3A8A]">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#1E3A8A] mb-2">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <Badge key={interest} className="bg-[#6366F1] text-white">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Goal */}
          <div className="p-4 bg-muted rounded-xl">
            <h3 className="text-sm font-semibold text-[#1E3A8A] mb-1">Collaboration Goal</h3>
            <p className="text-sm text-muted-foreground">{profile.goal}</p>
          </div>
        </div>
      </div>

      {/* Swipe Indicators */}
      <motion.div
        style={{
          opacity: useTransform(x, [0, 100], [0, 1]),
        }}
        className="absolute top-8 right-8 bg-[#10B981] text-white px-6 py-3 rounded-lg font-bold text-xl transform rotate-12"
      >
        CONNECT
      </motion.div>
      <motion.div
        style={{
          opacity: useTransform(x, [-100, 0], [1, 0]),
        }}
        className="absolute top-8 left-8 bg-[#EF4444] text-white px-6 py-3 rounded-lg font-bold text-xl transform -rotate-12"
      >
        SKIP
      </motion.div>
    </motion.div>
  );
}
