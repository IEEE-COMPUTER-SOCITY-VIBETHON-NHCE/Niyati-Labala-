import { useState } from 'react';
import { Plus, Check, Users, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { motion } from 'motion/react';

const activeTeams = [
  {
    id: 1,
    name: 'Healthcare AI App',
    description: 'Building an AI-powered healthcare diagnosis app',
    type: 'Hackathon',
    deadline: 'Mar 17, 2026',
    members: [
      { id: 1, name: 'You', role: 'Frontend', avatar: 'JD' },
      { id: 2, name: 'Sarah Chen', role: 'UI/UX', avatar: 'SC' },
      { id: 3, name: 'Mike Ross', role: 'Backend', avatar: 'MR' }
    ],
    requiredRoles: ['Frontend', 'Backend', 'UI/UX', 'ML Engineer'],
    progress: 75
  },
  {
    id: 2,
    name: 'ML Research Group',
    description: 'Researching neural network optimization techniques',
    type: 'Research',
    deadline: 'Ongoing',
    members: [
      { id: 1, name: 'You', role: 'Researcher', avatar: 'JD' },
      { id: 2, name: 'Priya Sharma', role: 'Data Analyst', avatar: 'PS' }
    ],
    requiredRoles: ['Researcher', 'Data Analyst', 'Python Expert'],
    progress: 66
  }
];

const availableTeams = [
  {
    id: 3,
    name: 'FinTech Startup MVP',
    description: 'Creating a minimum viable product for a fintech startup',
    type: 'Startup',
    creator: 'Alex Thompson',
    members: 2,
    requiredRoles: ['Frontend', 'Backend', 'UI/UX', 'DevOps', 'Marketing'],
    filledRoles: ['Backend', 'UI/UX'],
    missingRoles: ['Frontend', 'DevOps', 'Marketing'],
    matchScore: 94,
    availabilityMatch: 'High'
  },
  {
    id: 4,
    name: 'IoT Smart Campus',
    description: 'Building IoT sensors for campus automation',
    type: 'Project',
    creator: 'Maya Patel',
    members: 3,
    requiredRoles: ['IoT Developer', 'Frontend', 'Backend', 'Embedded Systems'],
    filledRoles: ['IoT Developer', 'Embedded Systems', 'Backend'],
    missingRoles: ['Frontend'],
    matchScore: 88,
    availabilityMatch: 'Medium'
  }
];

export default function TeamBuilder() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successTeam, setSuccessTeam] = useState<typeof availableTeams[0] | null>(null);

  const handleJoinTeam = (team: typeof availableTeams[0]) => {
    setSuccessTeam(team);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl text-[#1E3A8A] mb-2">Team Builder</h1>
              <p className="text-muted-foreground">Form teams and discover collaboration opportunities</p>
            </div>
            <Button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
              <Plus className="mr-2" size={20} />
              Create Team
            </Button>
          </div>
        </div>

        {/* Your Teams */}
        <section className="mb-12">
          <h2 className="text-2xl text-[#1E3A8A] mb-6">Your Teams</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activeTeams.map((team) => (
              <div key={team.id} className="bg-white rounded-xl p-6 shadow-sm border border-border">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[#1E3A8A] mb-1">{team.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{team.description}</p>
                    <div className="flex gap-2">
                      <Badge className="bg-[#6366F1] text-white">{team.type}</Badge>
                      <Badge variant="outline">{team.deadline}</Badge>
                    </div>
                  </div>
                </div>

                {/* Members */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[#1E3A8A] mb-3">Team Members</h4>
                  <div className="space-y-2">
                    {team.members.map((member) => (
                      <div key={member.id} className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] flex items-center justify-center text-white text-sm font-semibold">
                          {member.avatar}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-[#1E3A8A]">{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Role Coverage */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[#1E3A8A] mb-2">Required Roles</h4>
                  <div className="flex flex-wrap gap-2">
                    {team.requiredRoles.map((role) => {
                      const filled = team.members.some(m => m.role === role);
                      return (
                        <Badge
                          key={role}
                          className={filled ? 'bg-[#10B981] text-white' : 'bg-muted text-muted-foreground'}
                        >
                          {filled && <Check size={14} className="mr-1" />}
                          {role}
                        </Badge>
                      );
                    })}
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#1E3A8A]">Team Completion</span>
                    <span className="text-sm font-semibold text-[#6366F1]">{team.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#6366F1]"
                      style={{ width: `${team.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button variant="outline" className="flex-1">
                    Invite Members
                  </Button>
                  <Button className="flex-1 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Available Teams */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-2xl text-[#1E3A8A]">Recommended Teams</h2>
            <Sparkles className="text-[#F59E0B]" size={24} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {availableTeams.map((team) => (
              <div key={team.id} className="bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-[#1E3A8A]">{team.name}</h3>
                      <Badge className="bg-[#10B981] text-white">{team.matchScore}% Match</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{team.description}</p>
                    <div className="flex gap-2 mb-3">
                      <Badge className="bg-[#6366F1] text-white">{team.type}</Badge>
                      <Badge variant="outline">
                        <Users size={14} className="mr-1" />
                        {team.members} members
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Created by {team.creator}</p>
                  </div>
                </div>

                {/* Why This Match */}
                <div className="bg-[#E0E7FF] rounded-lg p-3 mb-4">
                  <p className="text-sm text-[#1E3A8A]">
                    <strong>Why this match?</strong> Your skills match {team.missingRoles[0]} role. 
                    {team.availabilityMatch === 'High' && ' Availability aligns perfectly!'}
                  </p>
                </div>

                {/* Skill Coverage Visual */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[#1E3A8A] mb-3">Roles Status</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Filled Roles */}
                    {team.filledRoles.map((role) => (
                      <div key={role} className="flex items-center gap-2 p-2 bg-green-50 rounded-lg">
                        <div className="h-6 w-6 rounded-full bg-[#10B981] flex items-center justify-center">
                          <Check size={14} className="text-white" />
                        </div>
                        <span className="text-sm text-[#10B981] font-medium">{role}</span>
                      </div>
                    ))}
                    {/* Missing Roles */}
                    {team.missingRoles.map((role) => (
                      <div key={role} className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                        <div className="h-6 w-6 rounded-full bg-[#F59E0B] flex items-center justify-center">
                          <AlertCircle size={14} className="text-white" />
                        </div>
                        <span className="text-sm text-[#F59E0B] font-medium">{role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Availability Alignment */}
                <div className="flex items-center gap-2 mb-4 p-3 bg-muted rounded-lg">
                  <div className={`h-3 w-3 rounded-full ${
                    team.availabilityMatch === 'High' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                  }`} />
                  <span className="text-sm font-medium">
                    {team.availabilityMatch} Availability Match
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleJoinTeam(team)}
                    className="flex-1 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90"
                  >
                    Request to Join
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Success Modal */}
      {showSuccessModal && successTeam && (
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
              <Check className="text-white" size={40} />
            </div>
            <h2 className="text-2xl text-[#1E3A8A] mb-2">Request Sent!</h2>
            <p className="text-muted-foreground mb-6">
              Your request to join "{successTeam.name}" has been sent to the team creator.
            </p>
            <Button className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90">
              View My Requests
            </Button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
