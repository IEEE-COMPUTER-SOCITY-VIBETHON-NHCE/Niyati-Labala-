import { useState } from 'react';
import { Plus, Send, Calendar as CalendarIcon, MapPin, Users, Bell } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const recentEvents = [
  {
    id: 1,
    title: 'Smart India Hackathon 2026',
    type: 'Hackathon',
    date: 'Mar 15, 2026',
    registrations: 145,
    status: 'Active',
    views: 320
  },
  {
    id: 2,
    title: 'AWS Workshop',
    type: 'Workshop',
    date: 'Mar 5, 2026',
    registrations: 67,
    status: 'Active',
    views: 189
  },
  {
    id: 3,
    title: 'AI & ML Seminar',
    type: 'Seminar',
    date: 'Mar 12, 2026',
    registrations: 98,
    status: 'Draft',
    views: 45
  }
];

export default function EventManagement() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Hackathon',
    date: '',
    time: '',
    location: '',
    description: '',
    category: 'Academic',
    maxParticipants: '',
    registrationDeadline: '',
    sendNotification: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Event created:', formData);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl text-[#1E3A8A] mb-2">Event Management</h1>
              <p className="text-muted-foreground">Create and manage campus events</p>
            </div>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90"
            >
              <Plus className="mr-2" size={20} />
              Create Event
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <CalendarIcon className="text-[#6366F1]" size={24} />
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">12</h3>
            <p className="text-sm text-muted-foreground">Active Events</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-[#10B981]" size={24} />
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">456</h3>
            <p className="text-sm text-muted-foreground">Total Registrations</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <Bell className="text-[#F59E0B]" size={24} />
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">8</h3>
            <p className="text-sm text-muted-foreground">Pending Approvals</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-2">
              <CalendarIcon className="text-[#EF4444]" size={24} />
            </div>
            <h3 className="text-2xl text-[#1E3A8A] mb-1">5</h3>
            <p className="text-sm text-muted-foreground">Events This Week</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Event Form / Recent Events */}
          <div className="lg:col-span-2">
            {showForm ? (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
                <h2 className="text-xl text-[#1E3A8A] mb-6">Create New Event</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Event Title */}
                  <div>
                    <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Event Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                      placeholder="Enter event title"
                      required
                    />
                  </div>

                  {/* Event Type & Category */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                        Event Type *
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                        required
                      >
                        <option>Hackathon</option>
                        <option>Workshop</option>
                        <option>Seminar</option>
                        <option>Competition</option>
                        <option>Conference</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                        Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                        required
                      >
                        <option>Academic</option>
                        <option>Technical</option>
                        <option>Cultural</option>
                        <option>Sports</option>
                        <option>Social</option>
                      </select>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                        Time *
                      </label>
                      <input
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                      placeholder="e.g., Main Auditorium, Lab 301"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                      Description *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none resize-none"
                      placeholder="Describe your event..."
                      required
                    />
                  </div>

                  {/* Max Participants & Registration Deadline */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                        Max Participants
                      </label>
                      <input
                        type="number"
                        value={formData.maxParticipants}
                        onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                        placeholder="Leave empty for unlimited"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#1E3A8A] mb-2">
                        Registration Deadline
                      </label>
                      <input
                        type="date"
                        value={formData.registrationDeadline}
                        onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-[#6366F1] outline-none"
                      />
                    </div>
                  </div>

                  {/* Send Notification */}
                  <div className="flex items-center gap-2 p-4 bg-[#E0E7FF] rounded-lg">
                    <input
                      type="checkbox"
                      id="notification"
                      checked={formData.sendNotification}
                      onChange={(e) => setFormData({ ...formData, sendNotification: e.target.checked })}
                      className="h-4 w-4 rounded border-border text-[#6366F1] focus:ring-[#6366F1]"
                    />
                    <label htmlFor="notification" className="text-sm text-[#1E3A8A]">
                      Send push notifications to all students
                    </label>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <Button type="submit" className="flex-1 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
                      <Send className="mr-2" size={18} />
                      Publish Event
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
                <h2 className="text-xl text-[#1E3A8A] mb-6">Recent Events</h2>
                
                <div className="space-y-3">
                  {recentEvents.map((event) => (
                    <div key={event.id} className="border border-border rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#1E3A8A] mb-1">{event.title}</h3>
                          <div className="flex flex-wrap gap-2">
                            <Badge className="bg-[#6366F1] text-white">{event.type}</Badge>
                            <Badge variant="outline">{event.date}</Badge>
                            <Badge
                              className={
                                event.status === 'Active'
                                  ? 'bg-[#10B981] text-white'
                                  : 'bg-[#F59E0B] text-white'
                              }
                            >
                              {event.status}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div className="p-3 bg-muted rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Registrations</p>
                          <p className="text-xl font-semibold text-[#1E3A8A]">{event.registrations}</p>
                        </div>
                        <div className="p-3 bg-muted rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Views</p>
                          <p className="text-xl font-semibold text-[#1E3A8A]">{event.views}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" className="flex-1 bg-[#6366F1] hover:bg-[#6366F1]/90">
                          <Bell size={14} className="mr-1" />
                          Notify
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions & Tips */}
          <div className="space-y-6">
            {/* Quick Tips */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="text-lg font-semibold text-[#1E3A8A] mb-4">Event Tips</h3>
              
              <div className="space-y-3">
                <div className="p-3 bg-[#E0E7FF] rounded-lg">
                  <h4 className="text-sm font-semibold text-[#1E3A8A] mb-1">Boost Visibility</h4>
                  <p className="text-xs text-muted-foreground">
                    Send notifications 1 week before and 1 day before the event
                  </p>
                </div>

                <div className="p-3 bg-[#E0E7FF] rounded-lg">
                  <h4 className="text-sm font-semibold text-[#1E3A8A] mb-1">Clear Details</h4>
                  <p className="text-xs text-muted-foreground">
                    Include prerequisites, schedule, and benefits
                  </p>
                </div>

                <div className="p-3 bg-[#E0E7FF] rounded-lg">
                  <h4 className="text-sm font-semibold text-[#1E3A8A] mb-1">Follow Up</h4>
                  <p className="text-xs text-muted-foreground">
                    Send reminder emails to registered participants
                  </p>
                </div>
              </div>
            </div>

            {/* Event Categories */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="text-lg font-semibold text-[#1E3A8A] mb-4">Popular Categories</h3>
              
              <div className="space-y-2">
                {[
                  { name: 'Hackathons', count: 8, color: 'bg-[#F59E0B]' },
                  { name: 'Workshops', count: 12, color: 'bg-[#6366F1]' },
                  { name: 'Seminars', count: 6, color: 'bg-[#10B981]' },
                  { name: 'Competitions', count: 4, color: 'bg-[#EF4444]' }
                ].map((category) => (
                  <div key={category.name} className="flex items-center justify-between p-2">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${category.color}`} />
                      <span className="text-sm text-[#1E3A8A]">{category.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground">
                      {category.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Help */}
            <div className="bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-sm mb-4 opacity-90">
                Check our event management guide for best practices
              </p>
              <Button className="w-full bg-white text-[#1E3A8A] hover:bg-white/90">
                View Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
