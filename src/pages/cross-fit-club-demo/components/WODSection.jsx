import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WODSection = () => {
  const [selectedWOD, setSelectedWOD] = useState('today');
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const wods = {
    today: {
      date: "December 28, 2024",
      name: "BEAST MODE",
      type: "For Time",
      rounds: 5,
      movements: [
        { name: "Deadlifts", reps: "15", weight: "225/155 lbs", rx: true },
        { name: "Box Jumps", reps: "20", height: "24/20 inches", rx: true },
        { name: "Pull-ups", reps: "10", variation: "Strict", rx: true }
      ],
      timeLimit: "20 minutes",
      scaling: {
        beginner: [
          { name: "Deadlifts", reps: "10", weight: "135/95 lbs" },
          { name: "Step-ups", reps: "20", height: "20/16 inches" },
          { name: "Ring Rows", reps: "10", variation: "Assisted" }
        ],
        intermediate: [
          { name: "Deadlifts", reps: "12", weight: "185/125 lbs" },
          { name: "Box Jumps", reps: "15", height: "20/16 inches" },
          { name: "Pull-ups", reps: "8", variation: "Kipping" }
        ]
      }
    },
    yesterday: {
      date: "December 27, 2024",
      name: "IRON WILL",
      type: "AMRAP 15",
      movements: [
        { name: "Thrusters", reps: "12", weight: "95/65 lbs", rx: true },
        { name: "Burpees", reps: "9", variation: "Over Bar", rx: true },
        { name: "Toes-to-Bar", reps: "6", variation: "Strict", rx: true }
      ],
      timeLimit: "15 minutes"
    },
    tomorrow: {
      date: "December 29, 2024",
      name: "FORGE STRENGTH",
      type: "5 Rounds",
      movements: [
        { name: "Back Squats", reps: "8", weight: "80% 1RM", rx: true },
        { name: "Handstand Push-ups", reps: "5", variation: "Strict", rx: true },
        { name: "Double Unders", reps: "50", variation: "Unbroken", rx: true }
      ],
      rest: "2 minutes between rounds"
    }
  };

  const leaderboard = [
    { rank: 1, name: "Sarah Chen", time: "12:34", level: "RX" },
    { rank: 2, name: "Mike Rodriguez", time: "13:45", level: "RX" },
    { rank: 3, name: "Emma Johnson", time: "14:12", level: "RX" },
    { rank: 4, name: "David Kim", time: "15:23", level: "Scaled" },
    { rank: 5, name: "Lisa Thompson", time: "16:01", level: "RX" }
  ];

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const startTimer = () => setIsTimerRunning(true);
  const pauseTimer = () => setIsTimerRunning(false);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimer(0);
  };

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
            WORKOUT OF THE DAY
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Challenge yourself with our daily WODs designed to push your limits and build elite fitness
          </p>
        </motion.div>

        {/* WOD Navigation */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-black/50 rounded-lg p-2 flex space-x-2">
            {Object.keys(wods)?.map((key) => (
              <button
                key={key}
                onClick={() => setSelectedWOD(key)}
                className={`px-6 py-3 rounded-lg font-bold text-sm uppercase transition-all duration-200 ${
                  selectedWOD === key
                    ? 'bg-red-600 text-white' :'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* WOD Details */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="bg-black/50 rounded-2xl p-8 border border-gray-800">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-black text-red-500 mb-2">
                    {wods?.[selectedWOD]?.name}
                  </h3>
                  <p className="text-gray-400">{wods?.[selectedWOD]?.date}</p>
                </div>
                <div className="text-right">
                  <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm">
                    {wods?.[selectedWOD]?.type}
                  </span>
                </div>
              </div>

              {/* Movements */}
              <div className="space-y-4 mb-8">
                {wods?.[selectedWOD]?.rounds && (
                  <div className="text-center mb-6">
                    <span className="text-2xl font-bold text-white">
                      {wods?.[selectedWOD]?.rounds} Rounds
                    </span>
                  </div>
                )}
                
                {wods?.[selectedWOD]?.movements?.map((movement, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="text-white font-bold">{movement?.name}</h4>
                        {movement?.variation && (
                          <p className="text-gray-400 text-sm">{movement?.variation}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold">{movement?.reps} reps</div>
                      {movement?.weight && (
                        <div className="text-gray-400 text-sm">{movement?.weight}</div>
                      )}
                      {movement?.height && (
                        <div className="text-gray-400 text-sm">{movement?.height}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Time Limit & Rest */}
              <div className="flex flex-wrap gap-4 mb-8">
                {wods?.[selectedWOD]?.timeLimit && (
                  <div className="bg-gray-800 px-4 py-2 rounded-lg">
                    <span className="text-gray-400 text-sm">Time Cap: </span>
                    <span className="text-white font-bold">{wods?.[selectedWOD]?.timeLimit}</span>
                  </div>
                )}
                {wods?.[selectedWOD]?.rest && (
                  <div className="bg-gray-800 px-4 py-2 rounded-lg">
                    <span className="text-gray-400 text-sm">Rest: </span>
                    <span className="text-white font-bold">{wods?.[selectedWOD]?.rest}</span>
                  </div>
                )}
              </div>

              {/* Scaling Options */}
              {wods?.[selectedWOD]?.scaling && (
                <div className="space-y-4">
                  <h4 className="text-white font-bold text-lg mb-4">Scaling Options</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <h5 className="text-yellow-500 font-bold mb-3">Beginner</h5>
                      {wods?.[selectedWOD]?.scaling?.beginner?.map((movement, index) => (
                        <div key={index} className="text-sm text-gray-300 mb-2">
                          {movement?.reps} {movement?.name} ({movement?.weight || movement?.height || movement?.variation})
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <h5 className="text-blue-500 font-bold mb-3">Intermediate</h5>
                      {wods?.[selectedWOD]?.scaling?.intermediate?.map((movement, index) => (
                        <div key={index} className="text-sm text-gray-300 mb-2">
                          {movement?.reps} {movement?.name} ({movement?.weight || movement?.height || movement?.variation})
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Timer & Leaderboard */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Timer */}
            <div className="bg-black/50 rounded-2xl p-6 border border-gray-800">
              <h4 className="text-white font-bold text-lg mb-4 text-center">WOD Timer</h4>
              <div className="text-center mb-6">
                <div className="text-4xl font-black text-red-500 mb-4">
                  {formatTime(timer)}
                </div>
                <div className="flex justify-center space-x-2">
                  <Button
                    variant={isTimerRunning ? "outline" : "default"}
                    size="sm"
                    onClick={isTimerRunning ? pauseTimer : startTimer}
                    className={isTimerRunning ? "border-red-500 text-red-500" : "bg-red-600 hover:bg-red-700"}
                    iconName={isTimerRunning ? "Pause" : "Play"}
                    iconPosition="left"
                  >
                    {isTimerRunning ? "Pause" : "Start"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={resetTimer}
                    className="border-gray-600 text-gray-400 hover:text-white"
                    iconName="RotateCcw"
                    iconPosition="left"
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-black/50 rounded-2xl p-6 border border-gray-800">
              <h4 className="text-white font-bold text-lg mb-4 flex items-center">
                <Icon name="Trophy" size={20} className="mr-2 text-yellow-500" />
                Today's Leaderboard
              </h4>
              <div className="space-y-3">
                {leaderboard?.map((entry) => (
                  <div key={entry?.rank} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        entry?.rank === 1 ? 'bg-yellow-500 text-black' :
                        entry?.rank === 2 ? 'bg-gray-400 text-black' :
                        entry?.rank === 3 ? 'bg-amber-600 text-white': 'bg-gray-600 text-white'
                      }`}>
                        {entry?.rank}
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{entry?.name}</div>
                        <div className={`text-xs ${entry?.level === 'RX' ? 'text-red-500' : 'text-blue-500'}`}>
                          {entry?.level}
                        </div>
                      </div>
                    </div>
                    <div className="text-white font-bold">{entry?.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WODSection;