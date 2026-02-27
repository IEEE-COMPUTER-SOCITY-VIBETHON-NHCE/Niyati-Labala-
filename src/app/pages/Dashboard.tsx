import { TrendingUp, Users, Calendar as CalendarIcon, Award, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { JoinedHobbiesWidget } from '../components/JoinedHobbiesWidget';

const recommendedCollaborators = [
  {
    id: 1,
    name: 'Sarah Chen',
    branch: 'Computer Science',
    year: '3rd Year',
    skills: ['Python', 'Machine Learning', 'TensorFlow'],
    compatibility: 92,
    reason: 'Shares 4 common skills and interested in AI projects',
    avatar: 'SC',
    available: true
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    branch: 'Information Technology',
    year: '2nd Year',
    skills: ['React', 'Node.js', 'UI/UX Design'],
    compatibility: 88,
    reason: 'Looking for hackathon partners, matches your goals',
    avatar: 'MR',
    available: true
  },
  {
    id: 3,
    name: 'Priya Sharma',
    branch: 'Data Science',
    year: '4th Year',
    skills: ['Data Analytics', 'Python', 'SQL'],
    compatibility: 85,
    reason: 'Expert in Data Science, complementary skills',
    avatar: 'PS',
    available: false
  }
];

const invites = [
  {
    id: 1,
    type: 'team',
    from: 'Alex Johnson',
    project: 'Healthcare AI App',
    role: 'Frontend Developer',
    time: '2 hours ago'
  },
  {
    id: 2,
    type: 'study',
    from: 'Emma Wilson',
    project: 'Algorithms Study Group',
    role: 'Member',
    time: '5 hours ago'
  }
];

const opportunities = [
  {
    id: 1,
    title: 'Smart India Hackathon 2026',
    type: 'Hackathon',
    date: 'Mar 15-17, 2026',
    slots: '2 slots remaining',
    color: 'bg-[#F59E0B]'
  },
  {
    id: 2,
    title: 'AWS Workshop: Cloud Computing',
    type: 'Workshop',
    date: 'Mar 5, 2026',
    slots: 'Register now',
    color: 'bg-[#6366F1]'
  },
  {
    id: 3,
    title: 'Research Project Submissions',
    type: 'Deadline',
    date: 'Mar 10, 2026',
    slots: '5 days left',
    color: 'bg-[#EF4444]'
  }
];

const upcomingSchedule = [
  { id: 1, title: 'Team Meeting - Healthcare AI', time: '2:00 PM', type: 'meeting' },
  { id: 2, title: 'Data Structures Assignment', time: '11:59 PM', type: 'deadline' },
  { id: 3, title: 'ML Workshop', time: 'Tomorrow, 10:00 AM', type: 'event' }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl text-[#1E3A8A] mb-2">Welcome back, John! 👋</h1>
          <p className="text-muted-foreground">Here's what's happening with your collaborations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-[#10B981]" size={24} />
              <span className="text-sm text-muted-foreground">This week</span>
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">12</h3>
            <p className="text-sm text-muted-foreground">New Matches</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-[#6366F1]" size={24} />
              <span className="text-sm text-muted-foreground">Active</span>
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">3</h3>
            <p className="text-sm text-muted-foreground">Team Projects</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <CalendarIcon className="text-[#F59E0B]" size={24} />
              <span className="text-sm text-muted-foreground">Upcoming</span>
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">5</h3>
            <p className="text-sm text-muted-foreground">Events</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <Award className="text-[#1E3A8A]" size={24} />
              <span className="text-sm text-muted-foreground">Total</span>
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">8</h3>
            <p className="text-sm text-muted-foreground">Collaborations</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Recommended Collaborators */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recommended Collaborators */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#1E3A8A]">Recommended Collaborators</h2>
                <Button variant="ghost" size="sm" className="text-[#6366F1]">
                  View All <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>

              <div className="space-y-4">
                {recommendedCollaborators.map((collab) => (
                  <div key={collab.id} className="border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white font-semibold">
                          {collab.avatar}
                        </div>
                        {collab.available && (
                          <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-[#10B981] border-2 border-white" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-[#1E3A8A]">{collab.name}</h3>
                            <p className="text-sm text-muted-foreground">{collab.branch} • {collab.year}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-semibold text-[#10B981]">{collab.compatibility}%</div>
                            <p className="text-xs text-muted-foreground">Match</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {collab.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="bg-[#E0E7FF] text-[#1E3A8A]">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div className="bg-muted rounded-lg p-3 mb-3">
                          <p className="text-sm text-muted-foreground">
                            <strong className="text-[#1E3A8A]">Why this match?</strong> {collab.reason}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button className="flex-1 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
                            Connect
                          </Button>
                          <Button variant="outline" className="flex-1">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Opportunities */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#1E3A8A]">Academic Opportunities</h2>
                <Button variant="ghost" size="sm" className="text-[#6366F1]">
                  View All <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>

              <div className="space-y-3">
                {opportunities.map((opp) => (
                  <div key={opp.id} className="flex items-center gap-4 p-4 border border-border rounded-xl hover:shadow-md transition-shadow">
                    <div className={`h-12 w-12 rounded-lg ${opp.color} flex items-center justify-center text-white`}>
                      <CalendarIcon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#1E3A8A]">{opp.title}</h3>
                      <p className="text-sm text-muted-foreground">{opp.type} • {opp.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-[#6366F1]">{opp.slots}</p>
                      <Button variant="ghost" size="sm" className="mt-1">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Invites & Schedule */}
          <div className="space-y-6">
            {/* Joined Hobbies Widget */}
            <JoinedHobbiesWidget />

            {/* Pending Invites */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h2 className="text-xl text-[#1E3A8A] mb-4">Pending Invites</h2>
              
              <div className="space-y-3">
                {invites.map((invite) => (
                  <div key={invite.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white text-xs">
                        {invite.from.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{invite.from}</p>
                        <p className="text-xs text-muted-foreground">{invite.time}</p>
                      </div>
                    </div>
                    <h4 className="font-semibold text-[#1E3A8A] mb-1">{invite.project}</h4>
                    <p className="text-sm text-muted-foreground mb-3">Role: {invite.role}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-[#10B981] hover:bg-[#10B981]/90">
                        <CheckCircle2 size={16} className="mr-1" />
                        Accept
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        Decline
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h2 className="text-xl text-[#1E3A8A] mb-4">Today's Schedule</h2>
              
              <div className="space-y-3">
                {upcomingSchedule.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <div className="h-10 w-10 rounded-lg bg-[#E0E7FF] flex items-center justify-center flex-shrink-0">
                      <Clock className="text-[#1E3A8A]" size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-[#1E3A8A]">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full mt-4">
                View Full Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}