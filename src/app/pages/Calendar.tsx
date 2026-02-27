import { useState } from 'react';
import { Plus, Bell, Bookmark, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const events = [
  {
    id: 1,
    title: 'Smart India Hackathon 2026',
    type: 'Hackathon',
    date: 'Mar 15, 2026',
    time: '9:00 AM - 6:00 PM',
    location: 'Main Auditorium',
    organizer: 'Innovation Cell',
    color: 'bg-[#F59E0B]',
    saved: true,
    reminder: true
  },
  {
    id: 2,
    title: 'AWS Workshop: Cloud Computing',
    type: 'Workshop',
    date: 'Mar 5, 2026',
    time: '2:00 PM - 5:00 PM',
    location: 'Lab 301',
    organizer: 'Tech Club',
    color: 'bg-[#6366F1]',
    saved: false,
    reminder: false
  },
  {
    id: 3,
    title: 'Data Structures Assignment',
    type: 'Assignment',
    date: 'Mar 8, 2026',
    time: '11:59 PM',
    location: 'Online Submission',
    organizer: 'Prof. Smith',
    color: 'bg-[#EF4444]',
    saved: false,
    reminder: true
  },
  {
    id: 4,
    title: 'AI & ML Seminar',
    type: 'Seminar',
    date: 'Mar 12, 2026',
    time: '10:00 AM - 12:00 PM',
    location: 'Seminar Hall',
    organizer: 'CS Department',
    color: 'bg-[#10B981]',
    saved: true,
    reminder: false
  },
  {
    id: 5,
    title: 'Mid-Term Exams Begin',
    type: 'Exam',
    date: 'Mar 20, 2026',
    time: 'All Day',
    location: 'Various Halls',
    organizer: 'Academics',
    color: 'bg-[#EF4444]',
    saved: false,
    reminder: true
  },
  {
    id: 6,
    title: 'Coding Competition',
    type: 'Competition',
    date: 'Mar 10, 2026',
    time: '3:00 PM - 7:00 PM',
    location: 'Computer Lab',
    organizer: 'CodeChef Chapter',
    color: 'bg-[#6366F1]',
    saved: false,
    reminder: false
  }
];

const upcomingDeadlines = [
  { id: 1, title: 'Data Structures Assignment', daysLeft: 5, type: 'Assignment' },
  { id: 2, title: 'Coding Competition Registration', daysLeft: 7, type: 'Event' },
  { id: 3, title: 'Research Paper Submission', daysLeft: 10, type: 'Deadline' }
];

const todayEvents = [
  { id: 1, title: 'Team Meeting - Healthcare AI', time: '2:00 PM', type: 'Meeting' },
  { id: 2, title: 'Study Session - Algorithms', time: '4:30 PM', type: 'Study' }
];

export default function Calendar() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [currentMonth] = useState('March 2026');

  const filters = ['All', 'Hackathons', 'Workshops', 'Assignments', 'Exams', 'Seminars'];

  const filteredEvents = selectedFilter === 'All'
    ? events
    : events.filter(event => event.type === selectedFilter.slice(0, -1));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl text-[#1E3A8A] mb-2">Smart Calendar</h1>
              <p className="text-muted-foreground">Stay on top of your academic schedule</p>
            </div>
            <Button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
              <Plus className="mr-2" size={20} />
              Add Event
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedFilter === filter
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-white border border-border text-muted-foreground hover:border-[#6366F1]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Calendar Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mini Calendar */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-[#1E3A8A]">{currentMonth}</h2>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <ChevronLeft size={20} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <ChevronRight size={20} />
                  </Button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 2; // Start from day 1 on Wednesday
                  const isToday = day === 27;
                  const hasEvent = [5, 8, 10, 12, 15, 20].includes(day);
                  
                  if (day < 1 || day > 31) {
                    return <div key={i} className="aspect-square" />;
                  }

                  return (
                    <button
                      key={i}
                      className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-all relative ${
                        isToday
                          ? 'bg-[#1E3A8A] text-white font-semibold'
                          : hasEvent
                          ? 'bg-[#E0E7FF] text-[#1E3A8A] hover:bg-[#6366F1] hover:text-white'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {day}
                      {hasEvent && (
                        <div className={`absolute bottom-1 w-1 h-1 rounded-full ${
                          isToday ? 'bg-white' : 'bg-[#6366F1]'
                        }`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Events List */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h2 className="text-xl text-[#1E3A8A] mb-4">Upcoming Events</h2>
              
              <div className="space-y-3">
                {filteredEvents.map((event) => (
                  <div key={event.id} className="border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-lg ${event.color} flex items-center justify-center flex-shrink-0`}>
                        <CalendarIcon className="text-white" size={24} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-[#1E3A8A] mb-1">{event.title}</h3>
                            <div className="flex flex-wrap gap-2 mb-2">
                              <Badge className={`${event.color} text-white`}>{event.type}</Badge>
                              <Badge variant="outline">{event.date}</Badge>
                            </div>
                          </div>
                          <div className="flex gap-1 flex-shrink-0 ml-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className={event.saved ? 'text-[#F59E0B]' : 'text-muted-foreground'}
                            >
                              <Bookmark size={18} fill={event.saved ? 'currentColor' : 'none'} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className={event.reminder ? 'text-[#6366F1]' : 'text-muted-foreground'}
                            >
                              <Bell size={18} fill={event.reminder ? 'currentColor' : 'none'} />
                            </Button>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground space-y-1">
                          <p>⏰ {event.time}</p>
                          <p>📍 {event.location}</p>
                          <p>👤 {event.organizer}</p>
                        </div>

                        <div className="flex gap-2 mt-3">
                          <Button size="sm" className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            Register
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Events */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h2 className="text-xl text-[#1E3A8A] mb-4">Today's Schedule</h2>
              
              <div className="space-y-3">
                {todayEvents.map((event) => (
                  <div key={event.id} className="p-3 bg-[#E0E7FF] rounded-lg">
                    <h4 className="font-medium text-[#1E3A8A] mb-1">{event.title}</h4>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">{event.time}</p>
                      <Badge variant="secondary" className="bg-white text-[#1E3A8A]">
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              {todayEvents.length === 0 && (
                <div className="text-center py-8">
                  <CalendarIcon className="mx-auto mb-2 text-muted-foreground" size={32} />
                  <p className="text-muted-foreground">No events today</p>
                </div>
              )}
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h2 className="text-xl text-[#1E3A8A] mb-4">Upcoming Deadlines</h2>
              
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <div key={deadline.id} className="p-3 border border-border rounded-lg">
                    <h4 className="font-medium text-[#1E3A8A] mb-2">{deadline.title}</h4>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{deadline.type}</Badge>
                      <span className={`text-sm font-semibold ${
                        deadline.daysLeft <= 5 ? 'text-[#EF4444]' : 'text-[#F59E0B]'
                      }`}>
                        {deadline.daysLeft} days left
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
              <p className="text-sm mb-4 opacity-90">
                Sync your calendar with team meetings and collaboration schedules
              </p>
              <Button className="w-full bg-white text-[#1E3A8A] hover:bg-white/90">
                Sync Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
