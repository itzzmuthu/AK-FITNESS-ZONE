import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import API from '../services/api';
import { Users, Dumbbell, Utensils, Plus, CheckCircle, Flame } from 'lucide-react';

export default function TrainerDashboard() {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [workoutTitle, setWorkoutTitle] = useState('Heavy Chest & Arms');
  const [exerciseName, setExerciseName] = useState('');
  const [setsReps, setSetsReps] = useState('4 Sets x 12 Reps');

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await API.get('/trainer/overview');
        if (res.data.success) {
          setMembers(res.data.assignedMembers);
          if (res.data.assignedMembers.length > 0) {
            setSelectedMember(res.data.assignedMembers[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load trainer overview', err);
      }
    };
    fetchOverview();
  }, []);

  const handleAssignWorkout = async (e) => {
    e.preventDefault();
    if (!selectedMember || !exerciseName) {
      alert('Please select a member and enter an exercise name.');
      return;
    }

    try {
      await API.post('/trainer/workout', {
        member_id: selectedMember.id,
        title: workoutTitle,
        exercises: [{ name: exerciseName, sets: setsReps }],
      });
      alert(`Assigned routine "${workoutTitle}" to ${selectedMember.name}`);
      setExerciseName('');
    } catch (err) {
      alert('Failed to assign workout plan.');
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-8 glass-panel p-6 rounded-3xl border border-zinc-800 bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
            TRAINER HUB
          </span>
          <h1 className="text-2xl sm:text-4xl font-black font-heading text-white mt-2">
            HEAD COACH <span className="text-gradient-gold">{user?.name}</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">Manage member workout routines, diets, and progress tracking</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Assigned Members Roster */}
        <div className="glass-panel p-6 rounded-3xl border border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white font-heading uppercase flex items-center gap-2">
              <Users className="w-5 h-5 text-yellow-500" /> Assigned Members ({members.length})
            </h3>
          </div>

          <div className="space-y-3">
            {members.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedMember(m)}
                className={`p-3 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                  selectedMember?.id === m.id
                    ? 'bg-yellow-600/20 border-yellow-500 text-white'
                    : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <img
                  src={m.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"}
                  alt={m.name}
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div className="overflow-hidden">
                  <h4 className="text-xs font-bold truncate">{m.name}</h4>
                  <p className="text-[10px] text-zinc-400 truncate">{m.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Workout Builder */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-zinc-800">
            <h3 className="text-lg font-bold text-white font-heading uppercase mb-2 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-yellow-500" /> ASSIGN WORKOUT ROUTINE
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Target Member: <strong className="text-yellow-400">{selectedMember?.name || 'Select Member'}</strong>
            </p>

            <form onSubmit={handleAssignWorkout} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-300 mb-1 block">Routine Name</label>
                <input
                  type="text"
                  value={workoutTitle}
                  onChange={(e) => setWorkoutTitle(e.target.value)}
                  placeholder="e.g. Bio-Mechanical Upper Body Hypertrophy"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-4 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 mb-1 block">Exercise Name</label>
                  <input
                    type="text"
                    required
                    value={exerciseName}
                    onChange={(e) => setExerciseName(e.target.value)}
                    placeholder="e.g. Bio-Mechanical Chest Press"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-4 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-300 mb-1 block">Sets & Reps</label>
                  <input
                    type="text"
                    required
                    value={setsReps}
                    onChange={(e) => setSetsReps(e.target.value)}
                    placeholder="e.g. 4 Sets x 12 Reps"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 px-4 text-xs text-white"
                  />
                </div>
              </div>

              <button type="submit" className="btn-gold text-xs py-3 px-6 mt-2">
                <Plus className="w-4 h-4" /> Assign Routine to {selectedMember?.name}
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
