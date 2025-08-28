import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const InteractiveSection = () => {
  const [activeTab, setActiveTab] = useState('pr-tracker');
  const [prData, setPrData] = useState({
    deadlift: '',
    squat: '',
    bench: '',
    clean: '',
    snatch: '',
    fran: '',
    grace: '',
    murph: ''
  });
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [selectedMovement, setSelectedMovement] = useState(null);

  const movements = [
    {
      id: 1,
      name: 'Deadlift',
      category: 'Strength',
      difficulty: 'Beginner',
      muscles: ['Hamstrings', 'Glutes', 'Lower Back', 'Traps'],
      video: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'The king of all lifts. Master the deadlift to build total-body strength and power.',
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Bend at hips and knees, grip bar with hands just outside legs',
        'Keep chest up, shoulders back, core tight',
        'Drive through heels, extend hips and knees simultaneously',
        'Stand tall with shoulders back, then lower with control'
      ],
      commonMistakes: [
        'Rounding the back',
        'Bar drifting away from body',
        'Not engaging lats',
        'Hyperextending at the top'
      ]
    },
    {
      id: 2,
      name: 'Thruster',
      category: 'Metabolic',
      difficulty: 'Intermediate',
      muscles: ['Quads', 'Shoulders', 'Core', 'Glutes'],
      video: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'A full-body movement combining front squat and push press. Perfect for conditioning.',
      instructions: [
        'Start with bar in front rack position',
        'Squat down keeping chest up and knees out',
        'Drive up explosively through heels',
        'Use momentum to press bar overhead',
        'Return to front rack and repeat'
      ],
      commonMistakes: [
        'Not going to full depth',
        'Pressing too early',
        'Losing front rack position',
        'Not using leg drive'
      ]
    },
    {
      id: 3,
      name: 'Pull-up',
      category: 'Gymnastics',
      difficulty: 'Intermediate',
      muscles: ['Lats', 'Rhomboids', 'Biceps', 'Core'],
      video: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Essential upper body pulling movement. Build strength and master the kip.',
      instructions: [
        'Hang from bar with full arm extension',
        'Engage lats and pull chest to bar',
        'Keep core tight throughout movement',
        'Lower with control to full extension',
        'Maintain hollow body position'
      ],
      commonMistakes: [
        'Not achieving full range of motion',
        'Kipping before building strength',
        'Swinging excessively',
        'Not engaging core'
      ]
    },
    {
      id: 4,
      name: 'Box Jump',
      category: 'Plyometric',
      difficulty: 'Beginner',
      muscles: ['Quads', 'Glutes', 'Calves', 'Core'],
      video: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Explosive jumping movement that builds power and coordination.',
      instructions: [
        'Stand arm\'s length from box',
        'Swing arms back and bend knees',
        'Jump explosively onto box',
        'Land softly with knees bent',
        'Step down or jump down with control'
      ],
      commonMistakes: [
        'Landing with straight legs',
        'Using box too high',
        'Not opening hips fully',
        'Jumping down recklessly'
      ]
    }
  ];

  const prCategories = [
    { name: 'Strength', exercises: ['deadlift', 'squat', 'bench'] },
    { name: 'Olympic', exercises: ['clean', 'snatch'] },
    { name: 'Benchmark', exercises: ['fran', 'grace', 'murph'] }
  ];

  const socialPosts = [
    {
      id: 1,
      user: '@forge_crossfit',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      caption: 'Monday motivation! Our athletes crushing today\'s WOD 💪 #MondayMotivation #CrossFit',
      likes: 234,
      comments: 45,
      time: '2h'
    },
    {
      id: 2,
      user: '@sarah_phoenix_cf',
      image: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      caption: 'New PR on clean & jerk! 165lbs 🔥 Thank you @forge_crossfit for the amazing coaching',
      likes: 189,
      comments: 32,
      time: '4h'
    },
    {
      id: 3,
      user: '@david_chen_athlete',
      image: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      caption: 'Competition prep is intense but this community makes it worth it! Regional bound 🏆',
      likes: 156,
      comments: 28,
      time: '6h'
    }
  ];

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setWorkoutTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handlePRSubmit = (exercise) => {
    if (prData?.[exercise]) {
      alert(`New ${exercise} PR recorded: ${prData?.[exercise]}! 🎉`);
    }
  };

  const tabs = [
    { id: 'pr-tracker', name: 'PR Tracker', icon: 'Trophy' },
    { id: 'timer', name: 'Workout Timer', icon: 'Clock' },
    { id: 'movements', name: 'Movement Library', icon: 'Play' },
    { id: 'social', name: 'Social Feed', icon: 'Instagram' }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            INTERACTIVE TOOLS
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Track your progress, time your workouts, learn new movements, and stay connected with our community.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="flex flex-wrap justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-black/50 rounded-lg p-2 flex flex-wrap gap-2">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-bold text-sm transition-all duration-200 ${
                  activeTab === tab?.id
                    ? 'bg-red-600 text-white' :'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="hidden sm:inline">{tab?.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* PR Tracker */}
          {activeTab === 'pr-tracker' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-black/50 rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-black text-white mb-6 text-center flex items-center justify-center">
                  <Icon name="Trophy" size={24} className="mr-3 text-yellow-500" />
                  Personal Record Tracker
                </h3>
                
                {prCategories?.map((category) => (
                  <div key={category?.name} className="mb-8">
                    <h4 className="text-red-500 font-bold text-lg mb-4">{category?.name}</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      {category?.exercises?.map((exercise) => (
                        <div key={exercise} className="bg-gray-800/50 p-4 rounded-lg">
                          <label className="text-white font-medium capitalize mb-2 block">
                            {exercise}
                          </label>
                          <div className="flex space-x-2">
                            <Input
                              type="text"
                              placeholder={exercise?.includes('fran') || exercise?.includes('grace') || exercise?.includes('murph') ? "Time (mm:ss)" : "Weight (lbs)"}
                              value={prData?.[exercise]}
                              onChange={(e) => setPrData(prev => ({ ...prev, [exercise]: e?.target?.value }))}
                              className="flex-1"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePRSubmit(exercise)}
                              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                              iconName="Plus"
                            >
                              Log
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                
                <div className="text-center mt-8">
                  <Button 
                    variant="default" 
                    className="bg-red-600 hover:bg-red-700"
                    iconName="BarChart3"
                    iconPosition="left"
                  >
                    View Progress Chart
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Workout Timer */}
          {activeTab === 'timer' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-black/50 rounded-2xl p-8 border border-gray-800 text-center">
                <h3 className="text-2xl font-black text-white mb-8 flex items-center justify-center">
                  <Icon name="Clock" size={24} className="mr-3 text-red-500" />
                  Workout Timer
                </h3>
                
                <div className="mb-8">
                  <div className="text-6xl font-black text-red-500 mb-6">
                    {formatTime(workoutTimer)}
                  </div>
                  
                  <div className="flex justify-center space-x-4">
                    <Button
                      variant={isTimerRunning ? "outline" : "default"}
                      size="lg"
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                      className={isTimerRunning ? "border-red-500 text-red-500" : "bg-red-600 hover:bg-red-700"}
                      iconName={isTimerRunning ? "Pause" : "Play"}
                      iconPosition="left"
                    >
                      {isTimerRunning ? "Pause" : "Start"}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => {
                        setIsTimerRunning(false);
                        setWorkoutTimer(0);
                      }}
                      className="border-gray-600 text-gray-400 hover:text-white"
                      iconName="RotateCcw"
                      iconPosition="left"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-4 text-left">
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="text-white font-bold mb-2">Quick Timers</h4>
                    <div className="space-y-2">
                      <button 
                        onClick={() => setWorkoutTimer(300)}
                        className="text-red-500 hover:text-red-400 text-sm block"
                      >
                        5:00 AMRAP
                      </button>
                      <button 
                        onClick={() => setWorkoutTimer(720)}
                        className="text-red-500 hover:text-red-400 text-sm block"
                      >
                        12:00 AMRAP
                      </button>
                      <button 
                        onClick={() => setWorkoutTimer(1200)}
                        className="text-red-500 hover:text-red-400 text-sm block"
                      >
                        20:00 For Time
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="text-white font-bold mb-2">Intervals</h4>
                    <div className="space-y-2">
                      <button className="text-blue-500 hover:text-blue-400 text-sm block">
                        Tabata (4:00)
                      </button>
                      <button className="text-blue-500 hover:text-blue-400 text-sm block">
                        EMOM (Every Minute)
                      </button>
                      <button className="text-blue-500 hover:text-blue-400 text-sm block">
                        Custom Intervals
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/50 p-4 rounded-lg">
                    <h4 className="text-white font-bold mb-2">Rest Timer</h4>
                    <div className="space-y-2">
                      <button 
                        onClick={() => setWorkoutTimer(60)}
                        className="text-green-500 hover:text-green-400 text-sm block"
                      >
                        1:00 Rest
                      </button>
                      <button 
                        onClick={() => setWorkoutTimer(120)}
                        className="text-green-500 hover:text-green-400 text-sm block"
                      >
                        2:00 Rest
                      </button>
                      <button 
                        onClick={() => setWorkoutTimer(180)}
                        className="text-green-500 hover:text-green-400 text-sm block"
                      >
                        3:00 Rest
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Movement Library */}
          {activeTab === 'movements' && (
            <div>
              <div className="grid lg:grid-cols-4 gap-6 mb-8">
                {movements?.map((movement) => (
                  <div 
                    key={movement?.id}
                    onClick={() => setSelectedMovement(movement)}
                    className="bg-black/50 rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 cursor-pointer transition-all duration-300"
                  >
                    <div className="aspect-video">
                      <Image
                        src={movement?.video}
                        alt={movement?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-bold">{movement?.name}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          movement?.difficulty === 'Beginner' ? 'bg-green-600/20 text-green-400' :
                          movement?.difficulty === 'Intermediate'? 'bg-yellow-600/20 text-yellow-400' : 'bg-red-600/20 text-red-400'
                        }`}>
                          {movement?.difficulty}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mb-3">{movement?.category}</p>
                      <div className="flex flex-wrap gap-1">
                        {movement?.muscles?.slice(0, 2)?.map((muscle, index) => (
                          <span key={index} className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs">
                            {muscle}
                          </span>
                        ))}
                        {movement?.muscles?.length > 2 && (
                          <span className="text-gray-500 text-xs">+{movement?.muscles?.length - 2}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Movement Detail Modal */}
              {selectedMovement && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                  <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-black text-white">{selectedMovement?.name}</h3>
                        <button
                          onClick={() => setSelectedMovement(null)}
                          className="text-gray-400 hover:text-white"
                        >
                          <Icon name="X" size={24} />
                        </button>
                      </div>
                      
                      <div className="grid lg:grid-cols-2 gap-8">
                        <div>
                          <div className="aspect-video rounded-lg overflow-hidden mb-4">
                            <Image
                              src={selectedMovement?.video}
                              alt={selectedMovement?.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-gray-300 mb-4">{selectedMovement?.description}</p>
                          <div className="flex items-center space-x-4 mb-4">
                            <span className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm">
                              {selectedMovement?.category}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              selectedMovement?.difficulty === 'Beginner' ? 'bg-green-600/20 text-green-400' :
                              selectedMovement?.difficulty === 'Intermediate'? 'bg-yellow-600/20 text-yellow-400' : 'bg-red-600/20 text-red-400'
                            }`}>
                              {selectedMovement?.difficulty}
                            </span>
                          </div>
                          <div>
                            <h4 className="text-white font-bold mb-2">Target Muscles</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedMovement?.muscles?.map((muscle, index) => (
                                <span key={index} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-lg text-sm">
                                  {muscle}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="mb-6">
                            <h4 className="text-white font-bold mb-3 flex items-center">
                              <Icon name="List" size={16} className="mr-2 text-green-500" />
                              Instructions
                            </h4>
                            <ol className="space-y-2">
                              {selectedMovement?.instructions?.map((instruction, index) => (
                                <li key={index} className="text-gray-300 text-sm flex items-start">
                                  <span className="bg-green-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">
                                    {index + 1}
                                  </span>
                                  {instruction}
                                </li>
                              ))}
                            </ol>
                          </div>
                          
                          <div>
                            <h4 className="text-white font-bold mb-3 flex items-center">
                              <Icon name="AlertTriangle" size={16} className="mr-2 text-yellow-500" />
                              Common Mistakes
                            </h4>
                            <ul className="space-y-2">
                              {selectedMovement?.commonMistakes?.map((mistake, index) => (
                                <li key={index} className="text-gray-300 text-sm flex items-start">
                                  <Icon name="X" size={14} className="text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                                  {mistake}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Social Feed */}
          {activeTab === 'social' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialPosts?.map((post) => (
                <div key={post?.id} className="bg-black/50 rounded-2xl overflow-hidden border border-gray-800">
                  <div className="aspect-square">
                    <Image
                      src={post?.image}
                      alt="Social post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Icon name="Instagram" size={16} className="text-pink-500" />
                      <span className="text-white font-bold text-sm">{post?.user}</span>
                      <span className="text-gray-500 text-xs">• {post?.time}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">{post?.caption}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Icon name="Heart" size={14} />
                          <span>{post?.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="MessageCircle" size={14} />
                          <span>{post?.comments}</span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-400"
                        iconName="ExternalLink"
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveSection;