import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const InteractiveTools = () => {
  const [activeTab, setActiveTab] = useState('bmi');
  
  // BMI Calculator State
  const [bmiData, setBmiData] = useState({
    height: '',
    weight: '',
    unit: 'metric'
  });
  const [bmiResult, setBmiResult] = useState(null);

  // Workout Planner State
  const [workoutData, setWorkoutData] = useState({
    goal: '',
    experience: '',
    daysPerWeek: '',
    timePerSession: ''
  });
  const [workoutPlan, setWorkoutPlan] = useState(null);

  // Membership Comparison State
  const [comparisonData, setComparisonData] = useState({
    currentGym: '',
    monthlyFee: '',
    features: []
  });

  const tabs = [
    { id: 'bmi', name: 'BMI Calculator', icon: 'Calculator' },
    { id: 'workout', name: 'Workout Planner', icon: 'Calendar' },
    { id: 'comparison', name: 'Gym Comparison', icon: 'BarChart3' }
  ];

  // BMI Calculator Functions
  const calculateBMI = () => {
    const height = parseFloat(bmiData?.height);
    const weight = parseFloat(bmiData?.weight);

    if (!height || !weight) return;

    let bmi;
    if (bmiData?.unit === 'metric') {
      bmi = weight / ((height / 100) ** 2);
    } else {
      bmi = (weight / (height ** 2)) * 703;
    }

    let category, color, advice;
    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-600';
      advice = 'Consider a strength training program to build healthy muscle mass.';
    } else if (bmi < 25) {
      category = 'Normal Weight';
      color = 'text-green-600';
      advice = 'Great! Maintain your current fitness routine and healthy lifestyle.';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'text-yellow-600';
      advice = 'A combination of cardio and strength training can help you reach your goals.';
    } else {
      category = 'Obese';
      color = 'text-red-600';
      advice = 'Consider our personal training programs for safe and effective weight loss.';
    }

    setBmiResult({
      bmi: bmi?.toFixed(1),
      category,
      color,
      advice
    });
  };

  // Workout Planner Functions
  const generateWorkoutPlan = () => {
    if (!workoutData?.goal || !workoutData?.experience || !workoutData?.daysPerWeek) return;

    const plans = {
      'weight-loss': {
        beginner: {
          '3': ['Full Body Strength', 'Cardio & Core', 'HIIT Training'],
          '4': ['Upper Body', 'Lower Body', 'Cardio', 'Full Body HIIT'],
          '5': ['Push Muscles', 'Pull Muscles', 'Legs', 'Cardio', 'Core & Flexibility']
        },
        intermediate: {
          '3': ['Push/Pull/Legs', 'HIIT Circuit', 'Functional Training'],
          '4': ['Upper Power', 'Lower Power', 'Cardio Intervals', 'Strength Circuit'],
          '5': ['Chest/Triceps', 'Back/Biceps', 'Legs/Glutes', 'Shoulders/Core', 'HIIT']
        },
        advanced: {
          '3': ['Heavy Compound', 'Metabolic Circuit', 'Power Training'],
          '4': ['Push Focus', 'Pull Focus', 'Leg Focus', 'Conditioning'],
          '5': ['Chest/Shoulders', 'Back/Biceps', 'Legs/Glutes', 'Arms/Core', 'HIIT/Cardio']
        }
      },
      'muscle-gain': {
        beginner: {
          '3': ['Full Body A', 'Full Body B', 'Full Body C'],
          '4': ['Upper Body', 'Lower Body', 'Push Focus', 'Pull Focus'],
          '5': ['Chest/Triceps', 'Back/Biceps', 'Legs', 'Shoulders', 'Arms/Core']
        },
        intermediate: {
          '3': ['Push/Pull/Legs', 'Upper/Lower/Full', 'Compound Focus'],
          '4': ['Chest/Triceps', 'Back/Biceps', 'Legs/Glutes', 'Shoulders/Arms'],
          '5': ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms']
        },
        advanced: {
          '3': ['Heavy Push/Pull/Legs', 'Power/Strength/Hypertrophy', 'Compound/Isolation/Conditioning'],
          '4': ['Chest/Triceps', 'Back/Biceps', 'Legs/Glutes', 'Shoulders/Arms'],
          '5': ['Chest/Shoulders', 'Back/Rear Delts', 'Legs/Calves', 'Arms', 'Weak Points']
        }
      },
      'endurance': {
        beginner: {
          '3': ['Base Cardio', 'Strength Support', 'Recovery Active'],
          '4': ['Long Cardio', 'Tempo Training', 'Strength', 'Recovery'],
          '5': ['Base Run', 'Interval Training', 'Cross Training', 'Strength', 'Recovery']
        },
        intermediate: {
          '3': ['Long Distance', 'Speed Work', 'Strength Training'],
          '4': ['Base Building', 'Tempo Runs', 'Intervals', 'Strength'],
          '5': ['Long Run', 'Tempo', 'Intervals', 'Cross Training', 'Strength']
        },
        advanced: {
          '3': ['Long Distance', 'High Intensity', 'Recovery/Strength'],
          '4': ['Base Miles', 'Tempo/Threshold', 'Speed Work', 'Strength'],
          '5': ['Long Run', 'Tempo Run', 'Intervals', 'Cross Training', 'Strength/Recovery']
        }
      }
    };

    const selectedPlan = plans?.[workoutData?.goal]?.[workoutData?.experience]?.[workoutData?.daysPerWeek];
    
    if (selectedPlan) {
      setWorkoutPlan({
        schedule: selectedPlan,
        goal: workoutData?.goal,
        experience: workoutData?.experience,
        duration: workoutData?.timePerSession
      });
    }
  };

  const membershipFeatures = [
    { id: 'equipment', name: 'Modern Equipment', fitcore: true },
    { id: 'classes', name: 'Group Classes', fitcore: true },
    { id: 'trainers', name: 'Personal Trainers', fitcore: true },
    { id: 'hours', name: '24/7 Access', fitcore: true },
    { id: 'sauna', name: 'Sauna & Steam', fitcore: true },
    { id: 'pool', name: 'Swimming Pool', fitcore: false },
    { id: 'childcare', name: 'Childcare', fitcore: false },
    { id: 'nutrition', name: 'Nutrition Coaching', fitcore: true },
    { id: 'recovery', name: 'Recovery Suite', fitcore: true },
    { id: 'app', name: 'Mobile App', fitcore: true }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Interactive
            <span className="text-orange-600"> Tools</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Use our interactive tools to plan your fitness journey, calculate your BMI, and compare membership options.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200 ${
                activeTab === tab?.id
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon name={tab?.icon} size={20} />
              <span className="font-medium">{tab?.name}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto">
          {/* BMI Calculator */}
          {activeTab === 'bmi' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <Icon name="Calculator" size={48} className="text-orange-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">BMI Calculator</h3>
                <p className="text-gray-600">Calculate your Body Mass Index and get personalized fitness recommendations</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {/* Unit Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Units</label>
                    <div className="flex space-x-4">
                      <button
                        onClick={() => setBmiData({...bmiData, unit: 'metric', height: '', weight: ''})}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          bmiData?.unit === 'metric' ?'bg-orange-600 text-white' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Metric (cm/kg)
                      </button>
                      <button
                        onClick={() => setBmiData({...bmiData, unit: 'imperial', height: '', weight: ''})}
                        className={`px-4 py-2 rounded-lg transition-colors ${
                          bmiData?.unit === 'imperial' ?'bg-orange-600 text-white' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Imperial (in/lbs)
                      </button>
                    </div>
                  </div>

                  {/* Height Input */}
                  <Input
                    label={`Height (${bmiData?.unit === 'metric' ? 'cm' : 'inches'})`}
                    type="number"
                    placeholder={bmiData?.unit === 'metric' ? '170' : '68'}
                    value={bmiData?.height}
                    onChange={(e) => setBmiData({...bmiData, height: e?.target?.value})}
                  />

                  {/* Weight Input */}
                  <Input
                    label={`Weight (${bmiData?.unit === 'metric' ? 'kg' : 'lbs'})`}
                    type="number"
                    placeholder={bmiData?.unit === 'metric' ? '70' : '154'}
                    value={bmiData?.weight}
                    onChange={(e) => setBmiData({...bmiData, weight: e?.target?.value})}
                  />

                  <Button
                    variant="default"
                    fullWidth
                    onClick={calculateBMI}
                    className="bg-orange-600 hover:bg-orange-700"
                    iconName="Calculator"
                    iconPosition="left"
                  >
                    Calculate BMI
                  </Button>
                </div>

                {/* Results */}
                <div className="flex items-center justify-center">
                  {bmiResult ? (
                    <div className="text-center p-6 bg-gray-50 rounded-xl w-full">
                      <div className="text-4xl font-bold text-orange-600 mb-2">
                        {bmiResult?.bmi}
                      </div>
                      <div className={`text-lg font-semibold mb-4 ${bmiResult?.color}`}>
                        {bmiResult?.category}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {bmiResult?.advice}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        iconName="Calendar"
                        iconPosition="left"
                      >
                        Book Consultation
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center text-gray-400">
                      <Icon name="Calculator" size={64} className="mx-auto mb-4 opacity-50" />
                      <p>Enter your details to calculate BMI</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Workout Planner */}
          {activeTab === 'workout' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <Icon name="Calendar" size={48} className="text-orange-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Workout Planner</h3>
                <p className="text-gray-600">Get a personalized workout plan based on your goals and experience</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {/* Goal Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Primary Goal</label>
                    <div className="space-y-2">
                      {[
                        { id: 'weight-loss', name: 'Weight Loss', icon: 'TrendingDown' },
                        { id: 'muscle-gain', name: 'Muscle Gain', icon: 'TrendingUp' },
                        { id: 'endurance', name: 'Endurance', icon: 'Heart' }
                      ]?.map((goal) => (
                        <button
                          key={goal?.id}
                          onClick={() => setWorkoutData({...workoutData, goal: goal?.id})}
                          className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                            workoutData?.goal === goal?.id
                              ? 'bg-orange-100 border-2 border-orange-600 text-orange-800' :'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                          }`}
                        >
                          <Icon name={goal?.icon} size={20} />
                          <span className="font-medium">{goal?.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Experience Level</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['beginner', 'intermediate', 'advanced']?.map((level) => (
                        <button
                          key={level}
                          onClick={() => setWorkoutData({...workoutData, experience: level})}
                          className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                            workoutData?.experience === level
                              ? 'bg-orange-600 text-white' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {level?.charAt(0)?.toUpperCase() + level?.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Days per Week */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Days per Week</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['3', '4', '5']?.map((days) => (
                        <button
                          key={days}
                          onClick={() => setWorkoutData({...workoutData, daysPerWeek: days})}
                          className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                            workoutData?.daysPerWeek === days
                              ? 'bg-orange-600 text-white' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {days} days
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time per Session */}
                  <Input
                    label="Time per Session (minutes)"
                    type="number"
                    placeholder="60"
                    value={workoutData?.timePerSession}
                    onChange={(e) => setWorkoutData({...workoutData, timePerSession: e?.target?.value})}
                  />

                  <Button
                    variant="default"
                    fullWidth
                    onClick={generateWorkoutPlan}
                    className="bg-orange-600 hover:bg-orange-700"
                    iconName="Zap"
                    iconPosition="left"
                  >
                    Generate Plan
                  </Button>
                </div>

                {/* Results */}
                <div className="flex items-center justify-center">
                  {workoutPlan ? (
                    <div className="w-full">
                      <h4 className="text-lg font-bold text-gray-900 mb-4">Your Workout Plan</h4>
                      <div className="space-y-3">
                        {workoutPlan?.schedule?.map((workout, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </div>
                            <span className="font-medium text-gray-800">{workout}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Recommended Duration</h5>
                        <p className="text-blue-700 text-sm">
                          {workoutPlan?.duration || '45-60'} minutes per session
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        fullWidth
                        className="mt-4"
                        iconName="Download"
                        iconPosition="left"
                      >
                        Download Plan
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center text-gray-400">
                      <Icon name="Calendar" size={64} className="mx-auto mb-4 opacity-50" />
                      <p>Select your preferences to generate a plan</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Membership Comparison */}
          {activeTab === 'comparison' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <Icon name="BarChart3" size={48} className="text-orange-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Gym Comparison</h3>
                <p className="text-gray-600">Compare FitCore with your current gym to see the value difference</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <Input
                    label="Current Gym Name"
                    type="text"
                    placeholder="Enter your current gym"
                    value={comparisonData?.currentGym}
                    onChange={(e) => setComparisonData({...comparisonData, currentGym: e?.target?.value})}
                  />

                  <Input
                    label="Monthly Fee ($)"
                    type="number"
                    placeholder="50"
                    value={comparisonData?.monthlyFee}
                    onChange={(e) => setComparisonData({...comparisonData, monthlyFee: e?.target?.value})}
                  />

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Features Available at Your Current Gym
                    </label>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {membershipFeatures?.map((feature) => (
                        <label key={feature?.id} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                            checked={comparisonData?.features?.includes(feature?.id)}
                            onChange={(e) => {
                              if (e?.target?.checked) {
                                setComparisonData({
                                  ...comparisonData,
                                  features: [...comparisonData?.features, feature?.id]
                                });
                              } else {
                                setComparisonData({
                                  ...comparisonData,
                                  features: comparisonData?.features?.filter(f => f !== feature?.id)
                                });
                              }
                            }}
                          />
                          <span className="text-gray-700">{feature?.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comparison Results */}
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Feature Comparison</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-4 text-sm font-semibold text-gray-600 border-b pb-2">
                      <div>Feature</div>
                      <div className="text-center">{comparisonData?.currentGym || 'Your Gym'}</div>
                      <div className="text-center">FitCore</div>
                    </div>
                    
                    {membershipFeatures?.map((feature) => (
                      <div key={feature?.id} className="grid grid-cols-3 gap-4 text-sm py-2 border-b border-gray-100">
                        <div className="text-gray-700">{feature?.name}</div>
                        <div className="text-center">
                          {comparisonData?.features?.includes(feature?.id) ? (
                            <Icon name="Check" size={16} className="text-green-600 mx-auto" />
                          ) : (
                            <Icon name="X" size={16} className="text-red-500 mx-auto" />
                          )}
                        </div>
                        <div className="text-center">
                          {feature?.fitcore ? (
                            <Icon name="Check" size={16} className="text-green-600 mx-auto" />
                          ) : (
                            <Icon name="X" size={16} className="text-red-500 mx-auto" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {comparisonData?.monthlyFee && (
                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                      <h5 className="font-semibold text-green-800 mb-2">Value Analysis</h5>
                      <div className="text-sm text-green-700">
                        <div className="flex justify-between mb-1">
                          <span>Your current gym:</span>
                          <span>${comparisonData?.monthlyFee}/month</span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span>FitCore Premium:</span>
                          <span>$59/month</span>
                        </div>
                        <div className="flex justify-between font-semibold pt-2 border-t border-green-200">
                          <span>Difference:</span>
                          <span className={parseFloat(comparisonData?.monthlyFee) > 59 ? 'text-green-600' : 'text-red-600'}>
                            ${Math.abs(parseFloat(comparisonData?.monthlyFee) - 59)}/month
                            {parseFloat(comparisonData?.monthlyFee) > 59 ? ' savings' : ' more'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button
                    variant="default"
                    fullWidth
                    className="mt-6 bg-orange-600 hover:bg-orange-700"
                    iconName="ArrowRight"
                    iconPosition="right"
                  >
                    Switch to FitCore
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InteractiveTools;