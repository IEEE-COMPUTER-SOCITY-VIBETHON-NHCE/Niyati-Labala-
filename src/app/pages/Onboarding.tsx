import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion } from 'motion/react';

const skills = [
  'Java', 'Python', 'JavaScript', 'C++', 'React', 'Node.js',
  'Machine Learning', 'Data Science', 'UI/UX Design', 'Flutter',
  'Django', 'DevOps', 'Cybersecurity', 'Blockchain', 'Cloud Computing'
];

const interests = [
  'Artificial Intelligence', 'Robotics', 'Finance & Fintech', 'Healthcare Tech',
  'Web Development', 'Mobile Apps', 'Game Development', 'Data Analytics',
  'IoT', 'Sustainability', 'EdTech', 'Social Impact'
];

const goals = [
  'Hackathons', 'Research Projects', 'Study Groups', 'Startup Ideas',
  'Open Source Contribution', 'Competitive Programming', 'Skill Exchange'
];

const availabilityOptions = [
  'Available for Collaboration',
  'Busy with Exams',
  'Available Evenings Only',
  'Weekends Only'
];

const collaborationPrefs = [
  'Remote Only',
  'In-Person Only',
  'Hybrid (Remote + In-Person)',
  'No Preference'
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [availability, setAvailability] = useState('');
  const [preference, setPreference] = useState('');

  const totalSteps = 5;

  const toggleSelection = (item: string, list: string[], setList: (list: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      navigate('/dashboard');
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return selectedSkills.length > 0;
      case 2: return selectedInterests.length > 0;
      case 3: return selectedGoals.length > 0;
      case 4: return availability !== '';
      case 5: return preference !== '';
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E3A8A] via-[#3B4C99] to-[#6366F1] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex h-16 w-16 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#6366F1] items-center justify-center mb-4">
              <span className="text-white text-2xl font-semibold">SC</span>
            </div>
            <h1 className="text-3xl text-[#1E3A8A] mb-2">Welcome to Smart Campus</h1>
            <p className="text-muted-foreground">Let's set up your collaboration profile</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                    step < currentStep
                      ? 'bg-[#10B981] text-white'
                      : step === currentStep
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step < currentStep ? <Check size={20} /> : step}
                </div>
                {step < 5 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      step < currentStep ? 'bg-[#10B981]' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            {/* Step 1: Skills */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-2xl text-[#1E3A8A] mb-2">Select Your Skills</h2>
                <p className="text-muted-foreground mb-6">Choose the technologies and skills you're proficient in</p>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSelection(skill, selectedSkills, setSelectedSkills)}
                      className={`px-4 py-2 rounded-full border-2 transition-all ${
                        selectedSkills.includes(skill)
                          ? 'border-[#1E3A8A] bg-[#E0E7FF] text-[#1E3A8A]'
                          : 'border-border hover:border-[#6366F1]'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Interests */}
            {currentStep === 2 && (
              <div>
                <h2 className="text-2xl text-[#1E3A8A] mb-2">Choose Your Interests</h2>
                <p className="text-muted-foreground mb-6">What domains excite you the most?</p>
                <div className="flex flex-wrap gap-3">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      onClick={() => toggleSelection(interest, selectedInterests, setSelectedInterests)}
                      className={`px-4 py-2 rounded-full border-2 transition-all ${
                        selectedInterests.includes(interest)
                          ? 'border-[#1E3A8A] bg-[#E0E7FF] text-[#1E3A8A]'
                          : 'border-border hover:border-[#6366F1]'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Goals */}
            {currentStep === 3 && (
              <div>
                <h2 className="text-2xl text-[#1E3A8A] mb-2">Set Your Goals</h2>
                <p className="text-muted-foreground mb-6">What do you want to collaborate on?</p>
                <div className="flex flex-wrap gap-3">
                  {goals.map((goal) => (
                    <button
                      key={goal}
                      onClick={() => toggleSelection(goal, selectedGoals, setSelectedGoals)}
                      className={`px-4 py-2 rounded-full border-2 transition-all ${
                        selectedGoals.includes(goal)
                          ? 'border-[#1E3A8A] bg-[#E0E7FF] text-[#1E3A8A]'
                          : 'border-border hover:border-[#6366F1]'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Availability */}
            {currentStep === 4 && (
              <div>
                <h2 className="text-2xl text-[#1E3A8A] mb-2">Set Your Availability</h2>
                <p className="text-muted-foreground mb-6">Let others know when you're available</p>
                <div className="space-y-3">
                  {availabilityOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setAvailability(option)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        availability === option
                          ? 'border-[#1E3A8A] bg-[#E0E7FF] text-[#1E3A8A]'
                          : 'border-border hover:border-[#6366F1]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Collaboration Preference */}
            {currentStep === 5 && (
              <div>
                <h2 className="text-2xl text-[#1E3A8A] mb-2">Collaboration Preference</h2>
                <p className="text-muted-foreground mb-6">How do you prefer to collaborate?</p>
                <div className="space-y-3">
                  {collaborationPrefs.map((pref) => (
                    <button
                      key={pref}
                      onClick={() => setPreference(pref)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        preference === pref
                          ? 'border-[#1E3A8A] bg-[#E0E7FF] text-[#1E3A8A]'
                          : 'border-border hover:border-[#6366F1]'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90"
            >
              {currentStep === totalSteps ? 'Complete' : 'Next'}
              <ChevronRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
