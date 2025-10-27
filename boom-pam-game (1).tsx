import React, { useState, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const BoomPamCompleteGame = () => {
  const [gameState, setGameState] = useState({
    gameStarted: false,
    startPhase: 0, // 0, 1, 2 for the three intro pages
    phase: 1,
    round: 1,
    maxRounds: 10,
    budget: 1000,
    targetAudience: {},
    slogan: '',
    sloganEffective: null,
    currentSimulation: [],
    simulationResults: [],
    roundEarnings: 0,
    marketPopulation: [],
    gameHistory: [],
    allSamples: {},
    analysisData: {
      sample: [],
      sampleSize: 5,
      showChart: false,
      analysisSubPhase: 0,
      currentSampleView: null
    },
    aiMentor: {
      messages: [],
      currentInput: '',
      isTyping: false,
      interactionCount: 0
    }
  });

  const [loading, setLoading] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const toggleAudio = () => {
    const audio = document.getElementById('startAudio');
    if (audio) {
      if (audioPlaying) {
        audio.pause();
        setAudioPlaying(false);
      } else {
        audio.play().catch(e => console.log('Audio play failed:', e));
        setAudioPlaying(true);
      }
    }
  };

  const playStartAudio = () => {
    const audio = document.getElementById('startAudio');
    if (audio) {
      audio.play().catch(e => console.log('Audio play failed:', e));
      setAudioPlaying(true);
    }
  };

  const handleIntroNext = () => {
    if (gameState.startPhase < 2) {
      setGameState(prev => ({ ...prev, startPhase: prev.startPhase + 1 }));
    } else {
      playStartAudio();
      setGameState(prev => ({
        ...prev,
        gameStarted: true
      }));
    }
  };

  useEffect(() => {
    const loadMarketData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://raw.githubusercontent.com/yotamlevinsky/TelAvivSynth/refs/heads/main/synthetic_tel_aviv_data_2025-09-03.csv');
        const csvText = await response.text();
        
        const lines = csvText.split('\n').slice(1);
        const data = lines
          .filter(line => line.trim())
          .map(line => {
            const [id, name, age, gender, neighborhood, income, consuming_sweet_drinks] = line.split(',');
            return {
              id: parseInt(id),
              name: name,
              age: parseInt(age),
              gender: gender === 'Male' ? 'זכר' : 'נקבה',
              neighborhood: neighborhood,
              income: parseInt(income),
              sugarPreference: consuming_sweet_drinks === 'High' ? 'גבוהה' : consuming_sweet_drinks === 'Moderate' ? 'בינונית' : 'נמוכה'
            };
          });
        
        setGameState(prev => ({
          ...prev,
          marketPopulation: data
        }));
      } catch (error) {
        console.error('Error loading data:', error);
        setGameState(prev => ({
          ...prev,
          marketPopulation: generateFallbackData()
        }));
      } finally {
        setLoading(false);
      }
    };

    loadMarketData();
  }, []);

  const generateFallbackData = () => {
    const hardcodedData = [
      {"id":1,"name":"נועה כץ","age":22,"gender":"Female","neighborhood":"שפירא","income":5884,"consuming_sweet_drinks":"Low"},
      {"id":2,"name":"נעמי בר","age":29,"gender":"Female","neighborhood":"כרם התימנים","income":7296,"consuming_sweet_drinks":"Low"},
      {"id":3,"name":"זבולון חדד","age":43,"gender":"Male","neighborhood":"בבלי","income":16900,"consuming_sweet_drinks":"Low"},
      {"id":4,"name":"טל לוי","age":36,"gender":"Female","neighborhood":"בבלי","income":13743,"consuming_sweet_drinks":"Low"},
      {"id":5,"name":"דנה פרידמן","age":31,"gender":"Female","neighborhood":"שפירא","income":5574,"consuming_sweet_drinks":"High"},
      {"id":6,"name":"מיכאל פרץ","age":28,"gender":"Male","neighborhood":"כרם התימנים","income":7303,"consuming_sweet_drinks":"Moderate"},
      {"id":7,"name":"עדי פרץ","age":34,"gender":"Male","neighborhood":"כרם התימנים","income":7836,"consuming_sweet_drinks":"Moderate"},
      {"id":8,"name":"עינב כהן","age":29,"gender":"Female","neighborhood":"שפירא","income":5850,"consuming_sweet_drinks":"Low"},
      {"id":9,"name":"יהונתן אזולאי","age":36,"gender":"Male","neighborhood":"שפירא","income":5630,"consuming_sweet_drinks":"High"},
      {"id":10,"name":"הדס גבאי","age":23,"gender":"Female","neighborhood":"שפירא","income":5589,"consuming_sweet_drinks":"High"},
      {"id":11,"name":"רון דיין","age":33,"gender":"Male","neighborhood":"שפירא","income":4942,"consuming_sweet_drinks":"High"},
      {"id":12,"name":"יגאל לוי","age":20,"gender":"Male","neighborhood":"שפירא","income":5942,"consuming_sweet_drinks":"High"},
      {"id":13,"name":"בועז אברהם","age":43,"gender":"Male","neighborhood":"כרם התימנים","income":6850,"consuming_sweet_drinks":"Low"},
      {"id":14,"name":"צפורה לוי","age":27,"gender":"Female","neighborhood":"שפירא","income":4127,"consuming_sweet_drinks":"Low"},
      {"id":15,"name":"מעכה בר","age":25,"gender":"Female","neighborhood":"כרם התימנים","income":6013,"consuming_sweet_drinks":"Moderate"},
      {"id":16,"name":"אבשלום וייס","age":23,"gender":"Male","neighborhood":"שפירא","income":4812,"consuming_sweet_drinks":"High"},
      {"id":17,"name":"שמשון סגל","age":33,"gender":"Male","neighborhood":"בבלי","income":17165,"consuming_sweet_drinks":"Moderate"},
      {"id":18,"name":"אווה גבאי","age":39,"gender":"Female","neighborhood":"כרם התימנים","income":7616,"consuming_sweet_drinks":"Low"},
      {"id":19,"name":"ליאור סגל","age":27,"gender":"Male","neighborhood":"שפירא","income":5393,"consuming_sweet_drinks":"High"},
      {"id":20,"name":"אריאל דוד","age":34,"gender":"Male","neighborhood":"כרם התימנים","income":6244,"consuming_sweet_drinks":"Moderate"}
    ];
    
    return hardcodedData.map(item => ({
      id: item.id,
      name: item.name,
      age: item.age,
      gender: item.gender === 'Male' ? 'זכר' : 'נקבה',
      neighborhood: item.neighborhood,
      income: item.income,
      sugarPreference: item.consuming_sweet_drinks === 'High' ? 'גבוהה' : 
                       item.consuming_sweet_drinks === 'Moderate' ? 'בינונית' : 'נמוכה'
    }));
  };

  const getAttributes = () => {
    const uniqueNeighborhoods = [...new Set(gameState.marketPopulation.map(p => p.neighborhood))].filter(n => n);
    const ageRanges = ['20-25', '26-30', '31-35', '36-40', '41-45', '46-50', '51-60'];
    
    return {
      gender: ['זכר', 'נקבה'],
      age: ageRanges,
      neighborhood: uniqueNeighborhoods.length > 0 ? uniqueNeighborhoods : ['שפירא', 'כרם התימנים', 'בבלי']
    };
  };

  const getAvailableCategories = () => {
    if (gameState.round === 1) return ['age'];
    if (gameState.round === 2) return ['age', 'neighborhood'];
    return ['age', 'neighborhood', 'gender'];
  };

  const handleAttributeChange = (category, value) => {
    setGameState(prev => ({
      ...prev,
      targetAudience: {
        ...prev.targetAudience,
        [category]: value
      }
    }));
  };

  const getSampleSize = () => {
    if (gameState.round === 1) return 5;
    if (gameState.round === 2) return 10;
    if (gameState.round === 3) return 15;
    return 20;
  };

  const proceedToPhase2 = () => {
    setGameState(prev => ({ ...prev, phase: 2 }));
  };

  const checkSlogan = () => {
    const effective = gameState.slogan.length > 5 && 
                     (gameState.slogan.includes('מתוק') || 
                      gameState.slogan.includes('טעים') || 
                      gameState.slogan.includes('רענן') ||
                      gameState.slogan.includes('מושלם') ||
                      gameState.slogan.includes('חדש') ||
                      gameState.slogan.includes('מיוחד'));
    
    setGameState(prev => ({ ...prev, sloganEffective: effective }));
  };

  const proceedToSimulation = () => {
    const shuffled = [...gameState.marketPopulation].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);
    
    setGameState(prev => ({
      ...prev,
      phase: 3,
      currentSimulation: selected,
      simulationResults: [],
      roundEarnings: 0
    }));
    
    setTimeout(() => runSimulation(selected), 1000);
  };

  const calculatePurchaseProbability = (customer) => {
    let probability = 0.10;
    
    let matchScore = 0;
    let totalPossible = 0;
    
    Object.entries(gameState.targetAudience).forEach(([key, value]) => {
      totalPossible++;
      
      if (key === 'gender' && customer.gender === value) {
        matchScore++;
      }
      
      if (key === 'neighborhood' && customer.neighborhood === value) {
        matchScore++;
      }
      
      if (key === 'age') {
        const customerAge = customer.age;
        const ranges = {
          '20-25': [20, 25], '26-30': [26, 30], '31-35': [31, 35],
          '36-40': [36, 40], '41-45': [41, 45], '46-50': [46, 50], '51-60': [51, 60]
        };
        const [min, max] = ranges[value] || [0, 0];
        if (customerAge >= min && customerAge <= max) {
          matchScore++;
        }
      }
    });
    
    if (totalPossible > 0) {
      probability += (matchScore / totalPossible) * 0.60;
    }
    
    if (customer.sugarPreference === 'גבוהה') {
      probability += 0.30;
    } else if (customer.sugarPreference === 'בינונית') {
      probability += 0.15;
    }
    
    if (gameState.sloganEffective && customer.sugarPreference === 'בינונית') {
      probability += 0.20;
    }
    
    if (customer.income > 10000) {
      probability += 0.10;
    }
    
    return Math.min(probability, 0.90);
  };

  const getMatchScore = (customer) => {
    let matches = 0;
    let total = Object.keys(gameState.targetAudience).length;
    
    Object.entries(gameState.targetAudience).forEach(([key, value]) => {
      if (key === 'gender' && customer.gender === value) matches++;
      if (key === 'neighborhood' && customer.neighborhood === value) matches++;
      
      if (key === 'age') {
        const customerAge = customer.age;
        const ranges = {
          '20-25': [20, 25], '26-30': [26, 30], '31-35': [31, 35],
          '36-40': [36, 40], '41-45': [41, 45], '46-50': [46, 50], '51-60': [51, 60]
        };
        const [min, max] = ranges[value] || [0, 0];
        if (customerAge >= min && customerAge <= max) matches++;
      }
    });
    
    return `${matches}/${total}`;
  };

  const runSimulation = (customers) => {
    const results = [];
    
    customers.forEach((customer, index) => {
      setTimeout(() => {
        const probability = calculatePurchaseProbability(customer);
        const purchased = Math.random() < probability;
        
        const result = {
          customer,
          purchased,
          earnings: purchased ? 5 : 0,
          matchScore: getMatchScore(customer)
        };
        
        results.push(result);
        
        setGameState(prev => ({
          ...prev,
          simulationResults: [...prev.simulationResults, result],
          roundEarnings: prev.roundEarnings + result.earnings
        }));
        
        if (index === customers.length - 1) {
          setTimeout(() => {
            const totalEarnings = results.reduce((sum, r) => sum + r.earnings, 0);
            
            const shuffled = [...gameState.marketPopulation].sort(() => 0.5 - Math.random());
            const autoSample = shuffled.slice(0, getSampleSize());
            
            setGameState(prev => ({
              ...prev,
              phase: 4,
              budget: prev.budget + totalEarnings,
              gameHistory: [...prev.gameHistory, {
                round: prev.round,
                earnings: totalEarnings,
                targetAudience: { ...prev.targetAudience },
                slogan: prev.slogan,
                sloganEffective: prev.sloganEffective
              }],
              allSamples: {
                ...prev.allSamples,
                [prev.round]: autoSample
              },
              analysisData: {
                sample: autoSample,
                sampleSize: getSampleSize(),
                showChart: true,
                analysisSubPhase: 1,
                currentSampleView: prev.round
              },
              aiMentor: {
                messages: [],
                currentInput: '',
                isTyping: false,
                interactionCount: 0
              }
            }));
          }, 1500);
        }
      }, index * 800);
    });
  };

  const nextAnalysisSubPhase = () => {
    setGameState(prev => ({
      ...prev,
      analysisData: {
        ...prev.analysisData,
        analysisSubPhase: prev.analysisData.analysisSubPhase + 1
      }
    }));
  };

  const viewHistoricalSample = (roundNumber) => {
    setGameState(prev => ({
      ...prev,
      analysisData: {
        ...prev.analysisData,
        currentSampleView: roundNumber,
        sample: prev.allSamples[roundNumber] || prev.analysisData.sample
      }
    }));
  };

  const getCurrentViewedSample = () => {
    const viewRound = gameState.analysisData.currentSampleView || gameState.round;
    return gameState.allSamples[viewRound] || gameState.analysisData.sample || [];
  };

  const sendToAIMentor = async () => {
    if (!gameState.aiMentor.currentInput.trim()) return;
    
    const userMessage = gameState.aiMentor.currentInput;
    
    setGameState(prev => ({
      ...prev,
      aiMentor: {
        ...prev.aiMentor,
        messages: [...prev.aiMentor.messages, { type: 'user', text: userMessage }],
        currentInput: '',
        isTyping: true,
        interactionCount: prev.aiMentor.interactionCount + 1
      }
    }));
    
    setTimeout(() => {
      let fallbackResponse;
      const userLower = userMessage.toLowerCase();
      
      if (userLower.includes('השערה') || userLower.includes('חושב')) {
        fallbackResponse = 'מענין! מה גרם לכם לחשוב כך? האם ראיתם דפוס מסוים בנתונים שהוביל אתכם למסקנה הזו?';
      } else if (userLower.includes('מדגם')) {
        fallbackResponse = `${gameState.analysisData.sampleSize} אנשים מתוך 20 - זה מדגם קטן. מה אתם חושבים שזה אומר על הדיוק של המסקנות שלנו?`;
      } else if (userLower.includes('גרף') || userLower.includes('גראף')) {
        fallbackResponse = 'הגרף מראה לנו התפלגות מענינת! איזה דפוסים אתם רואים? האם יש קבוצות מסוימות שבולטות?';
      } else {
        fallbackResponse = 'מענין! איזה דפוס ראיתם במדגם? בואו נחשוב יחד - מה הנתונים מספרים לנו על הקהל?';
      }
      
      setGameState(prev => ({
        ...prev,
        aiMentor: {
          ...prev.aiMentor,
          messages: [...prev.aiMentor.messages, { 
            type: 'ai', 
            text: fallbackResponse
          }],
          isTyping: false
        }
      }));
    }, 1500);
  };

  const canProceedToNextRound = () => {
    return gameState.aiMentor.interactionCount >= 2;
  };

  const startNewRound = () => {
    if (gameState.round >= gameState.maxRounds) {
      alert(`המשחק הסתיים! רווחת בסך הכל: ₪${gameState.budget - 1000}`);
      return;
    }
    
    if (!canProceedToNextRound()) {
      alert('לפני שנמשיך לסיבוב הבא, בואו נדבר עוד קצת עם המנטור על התוצאות!');
      return;
    }
    
    setGameState(prev => ({
      ...prev,
      phase: 1,
      round: prev.round + 1,
      targetAudience: {},
      slogan: '',
      sloganEffective: null,
      currentSimulation: [],
      simulationResults: [],
      roundEarnings: 0,
      analysisData: { sample: [], sampleSize: getSampleSize(), showChart: false, analysisSubPhase: 0, currentSampleView: null },
      aiMentor: { messages: [], currentInput: '', isTyping: false, interactionCount: 0 }
    }));
  };

  const renderCustomChart = (sampleData = null) => {
    const dataToUse = sampleData || gameState.analysisData.sample;
    if (!dataToUse || !dataToUse.length) return null;

    const neighborhoods = [...new Set(dataToUse.map(p => p.neighborhood))];
    const chartData = dataToUse.map(person => ({
      ...person,
      neighborhoodIndex: neighborhoods.indexOf(person.neighborhood),
      color: person.gender === 'זכר' ? '#3B82F6' : '#EC4899'
    }));

    return (
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="age" 
            type="number" 
            domain={['dataMin - 1', 'dataMax + 1']}
            tick={{ fontSize: 10 }}
            label={{ value: 'גיל', position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            dataKey="neighborhoodIndex" 
            type="number" 
            domain={[0, neighborhoods.length - 1]}
            tick={{ fontSize: 8 }}
            tickFormatter={(value) => neighborhoods[value] ? neighborhoods[value].split(' ')[0] : ''}
            label={{ value: 'שכונה', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={({ payload }) => {
            if (payload && payload[0]) {
              const data = payload[0].payload;
              return (
                <div className="bg-white p-2 border rounded shadow-lg text-right text-xs">
                  <div>{data.name}</div>
                  <div>גיל: {data.age}</div>
                  <div>מגדר: {data.gender}</div>
                  <div>שכונה: {data.neighborhood}</div>
                </div>
              );
            }
            return null;
          }} />
          <Scatter dataKey="neighborhoodIndex">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600 mb-4">טוען נתונים...</div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  // THREE INTRO PAGES
  if (!gameState.gameStarted) {
    return (
      <>
        <audio 
          id="startAudio" 
          loop 
          onPlay={() => setAudioPlaying(true)}
          onPause={() => setAudioPlaying(false)}
          onEnded={() => setAudioPlaying(false)}
        >
          <source src="https://static.wixstatic.com/mp3/35149b_9a5500c9d9784b0da32f1690e6f5f840.mp3" type="audio/mpeg" />
        </audio>

        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in {
            animation: fadeIn 0.8s ease-out;
          }
        `}</style>

        {/* PAGE 0: THE URGENT CALL */}
        {gameState.startPhase === 0 && (
          <div className="min-h-screen bg-blue-800 flex items-center justify-center p-4" dir="rtl">
            <div className="text-center max-w-4xl mx-auto animate-fade-in">
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold mb-12 drop-shadow-2xl leading-tight px-4">
                תקשיב טוב טוב בחור צעיר אנחנו צריכים אותך למשימה
              </h1>
              <button
                onClick={handleIntroNext}
                className="bg-white text-blue-800 hover:bg-gray-100 font-bold text-2xl md:text-3xl px-12 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
              >
                כן
              </button>
            </div>
          </div>
        )}

        {/* PAGE 1: THE BOOM PAM MISSION */}
        {gameState.startPhase === 1 && (
          <div className="min-h-screen bg-blue-800 flex items-center justify-center p-4" dir="rtl">
            <div className="text-center max-w-4xl mx-auto animate-fade-in">
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold mb-12 drop-shadow-2xl leading-tight px-4">
                אנחנו חייבים למכור כמה שיותר פחיות של בום פאם
              </h1>
              <button
                onClick={handleIntroNext}
                className="bg-white text-blue-800 hover:bg-gray-100 font-bold text-2xl md:text-3xl px-12 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
              >
                כן בוס
              </button>
            </div>
          </div>
        )}

        {/* PAGE 2: THE CONQUEST OF TEL AVIV */}
        {gameState.startPhase === 2 && (
          <div className="min-h-screen bg-blue-800 flex items-center justify-center p-4" dir="rtl">
            <div className="text-center max-w-5xl mx-auto animate-fade-in">
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold mb-12 drop-shadow-2xl leading-tight px-4">
                אנחנו רוצים להשתלט על העיר תל אביב
              </h1>
              <button
                onClick={handleIntroNext}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 font-bold text-xl md:text-2xl lg:text-3xl px-8 md:px-12 py-4 md:py-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse leading-tight max-w-3xl"
              >
                אני מוכן להתחיל את מסע הפרסום האגרסיבי ביותר שנראה אי פעם
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // MAIN GAME STARTS HERE
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50" dir="rtl">
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-pulse {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>

      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">BOOM PAM</h1>
            <p className="text-purple-200">המשחק שילמד אותך איך לנהל חברה!</p>
          </div>
          <div className="text-left">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold">₪{gameState.budget}</div>
              <div className="text-sm">סיבוב {gameState.round}/{gameState.maxRounds}</div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">

        {gameState.phase === 1 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-center">שלב 1: בחירת קהל יעד</h3>
              <p className="text-center text-gray-600 mb-6">
                {gameState.round === 1 && 'בחר קטגוריית גיל'}
                {gameState.round === 2 && 'בחר גיל ושכונה'}
                {gameState.round >= 3 && 'בחר מכל קטגוריה'}
              </p>
              
              <div className="space-y-6 mb-8">
                
                {/* Age Dropdown - Available in all rounds */}
                {getAvailableCategories().includes('age') && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <label className="block font-semibold mb-3 text-right">גיל:</label>
                    <select
                      value={gameState.targetAudience.age || ''}
                      onChange={(e) => handleAttributeChange('age', e.target.value)}
                      className="w-full p-3 border rounded-lg text-right bg-white"
                    >
                      <option value="">בחר טווח גילאים</option>
                      {getAttributes().age.map(range => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Neighborhood Dropdown - Available from round 2 */}
                {getAvailableCategories().includes('neighborhood') && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <label className="block font-semibold mb-3 text-right">שכונה:</label>
                    <select
                      value={gameState.targetAudience.neighborhood || ''}
                      onChange={(e) => handleAttributeChange('neighborhood', e.target.value)}
                      className="w-full p-3 border rounded-lg text-right bg-white"
                    >
                      <option value="">בחר שכונה</option>
                      {getAttributes().neighborhood.map(area => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Gender Dropdown - Available from round 3 */}
                {getAvailableCategories().includes('gender') && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <label className="block font-semibold mb-3 text-right">מגדר:</label>
                    <select
                      value={gameState.targetAudience.gender || ''}
                      onChange={(e) => handleAttributeChange('gender', e.target.value)}
                      className="w-full p-3 border rounded-lg text-right bg-white"
                    >
                      <option value="">בחר מגדר</option>
                      {getAttributes().gender.map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                )}

              </div>

              {/* Display current selections */}
              {Object.keys(gameState.targetAudience).length > 0 && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold mb-2">הקהל היעד שנבחר:</h4>
                  {Object.entries(gameState.targetAudience).map(([key, value]) => (
                    <div key={key} className="text-sm">
                      <span className="font-medium">
                        {key === 'gender' ? 'מגדר' : key === 'age' ? 'גיל' : 'שכונה'}:
                      </span> {value}
                    </div>
                  ))}
                </div>
              )}

              <div className="text-center">
                <button
                  onClick={proceedToPhase2}
                  disabled={!gameState.targetAudience.age}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold"
                >
                  המשך לשלב 2
                </button>
              </div>
            </div>
          </div>
        )}

        {gameState.phase === 2 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-center">שלב 2: יצירת מסר פרסומי</h3>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2">קהל היעד שלכם:</h4>
                {Object.entries(gameState.targetAudience).map(([key, value]) => (
                  <div key={key} className="text-sm">
                    <span className="font-medium">
                      {key === 'gender' ? 'מגדר' : key === 'age' ? 'גיל' : 'שכונה'}:
                    </span> {value}
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <label className="block font-semibold mb-2">המסר הפרסומי שלכם:</label>
                <input
                  type="text"
                  value={gameState.slogan}
                  onChange={(e) => setGameState(prev => ({ 
                    ...prev, 
                    slogan: e.target.value, 
                    sloganEffective: null 
                  }))}
                  className="w-full p-3 border rounded-lg text-right"
                  placeholder="כתבו מסר פרסומי מענין..."
                />
              </div>

              <div className="mb-6 text-center">
                <button
                  onClick={checkSlogan}
                  disabled={!gameState.slogan.trim()}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg"
                >
                  בדוק מסר
                </button>
              </div>

              {gameState.sloganEffective !== null && (
                <div className={`p-4 rounded-lg mb-6 ${
                  gameState.sloganEffective ? 'bg-green-100 border border-green-400' : 'bg-red-100 border border-red-400'
                }`}>
                  <div className={`font-semibold ${
                    gameState.sloganEffective ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {gameState.sloganEffective 
                      ? 'מסר מצוין! יעזור למכירות!' 
                      : 'אפשר לשפר - נסו מילים כמו "מתוק", "טעים", "רענן"'
                    }
                  </div>
                </div>
              )}

              {gameState.sloganEffective !== null && (
                <div className="text-center">
                  <button
                    onClick={proceedToSimulation}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold"
                  >
                    התחל סימולציה
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {gameState.phase === 3 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-center">שלב 3: סימולציית השוק</h3>
              
              <div className="mb-4 bg-blue-50 p-3 rounded-lg text-center">
                <span className="font-semibold">רווחים: ₪{gameState.roundEarnings}</span>
              </div>

              <div className="space-y-4">
                {gameState.simulationResults.map((result, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="text-right">
                        <div className="font-semibold">{result.customer.name}</div>
                        <div className="text-sm text-gray-600">
                          {result.customer.gender}, {result.customer.age} שנים, {result.customer.neighborhood}
                        </div>
                        <div className="text-sm text-gray-600">
                          העדפת סוכר: {result.customer.sugarPreference}
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="bg-blue-100 px-2 py-1 rounded text-xs">
                          התאמה: {result.matchScore}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`text-center p-2 rounded mt-2 font-semibold ${
                      result.purchased ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {result.purchased ? 'קנה! +₪5' : 'לא קנה'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {gameState.phase === 4 && (
          <div className="max-w-6xl mx-auto">
            
            {/* SUB-PHASE 1: Intro Screen Before Sample */}
            {gameState.analysisData.analysisSubPhase === 1 && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-2xl font-bold mb-4 text-center">תוצאות הסיבוב</h3>
                  <div className="text-center p-4 bg-green-50 rounded-lg mb-8">
                    <div className="text-3xl font-bold text-green-800">₪{gameState.roundEarnings}</div>
                    <div className="text-green-600">רווח בסיבוב זה</div>
                  </div>

                  <div className="text-center space-y-6 py-12">
                    <h4 className="text-2xl font-bold text-gray-800">
                      צוות הדאטא שלנו אסף לך נתונים על השכונה
                    </h4>
                    <p className="text-lg text-gray-600">
                      לחץ על הכפתור לראות את המדגם
                    </p>
                    <button
                      onClick={nextAnalysisSubPhase}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-lg font-semibold text-xl animate-pulse"
                    >
                      הצג מדגם
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PHASE 2: Sample Display - Table and Chart Side by Side */}
            {gameState.analysisData.analysisSubPhase === 2 && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-2xl font-bold mb-4 text-center">תוצאות הסיבוב</h3>
                  <div className="text-center p-4 bg-green-50 rounded-lg mb-6">
                    <div className="text-3xl font-bold text-green-800">₪{gameState.roundEarnings}</div>
                    <div className="text-green-600">רווח בסיבוב זה</div>
                  </div>

                  <h4 className="text-xl font-bold mb-4 text-center">מדגם מתושבי תל אביב</h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Sample Data Table */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold mb-3 text-center">נתוני המדגם</h5>
                      <div className="overflow-x-auto max-h-96 overflow-y-auto border rounded bg-white">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-100 sticky top-0">
                            <tr>
                              <th className="p-2 text-right">שם</th>
                              <th className="p-2 text-right">גיל</th>
                              <th className="p-2 text-right">מגדר</th>
                              <th className="p-2 text-right">שכונה</th>
                            </tr>
                          </thead>
                          <tbody>
                            {getCurrentViewedSample().map(person => (
                              <tr key={person.id} className="border-t hover:bg-gray-50">
                                <td className="p-2">{person.name}</td>
                                <td className="p-2">{person.age}</td>
                                <td className="p-2">{person.gender}</td>
                                <td className="p-2 text-xs">{person.neighborhood}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Sample Chart */}
                    <div className="border rounded-lg p-4 bg-white">
                      <h5 className="font-semibold mb-3 text-center">גרף המדגם: שכונה לפי גיל</h5>
                      <div className="text-xs text-gray-600 mb-2 text-center">
                        <span className="inline-block w-3 h-3 bg-blue-500 rounded mr-1"></span>זכר
                        <span className="inline-block w-3 h-3 bg-pink-500 rounded mr-1 ml-3"></span>נקבה
                      </div>
                      <div className="h-80">
                        {renderCustomChart(getCurrentViewedSample())}
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-6">
                    <button
                      onClick={nextAnalysisSubPhase}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold text-lg"
                    >
                      המשך למנטור החכם
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-PHASE 3: AI Mentor with Historical Sample Buttons */}
            {gameState.analysisData.analysisSubPhase === 3 && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-2xl font-bold mb-6 text-center">המנטור החכם</h3>
                  
                  {/* Historical Sample Buttons */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-center">מדגמים מהסיבובים</h4>
                    <div className="flex flex-wrap gap-3 justify-center">
                      {Object.keys(gameState.allSamples).sort((a, b) => parseInt(a) - parseInt(b)).map(roundNum => (
                        <button
                          key={roundNum}
                          onClick={() => viewHistoricalSample(parseInt(roundNum))}
                          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                            gameState.analysisData.currentSampleView === parseInt(roundNum)
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                          }`}
                        >
                          מדגם סיבוב {roundNum}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Currently Viewed Sample Display */}
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <h5 className="font-semibold mb-3 text-center">
                      מדגם סיבוב {gameState.analysisData.currentSampleView} 
                      <span className="text-sm text-gray-600 mr-2">({getCurrentViewedSample().length} אנשים)</span>
                    </h5>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Mini Sample Table */}
                      <div className="bg-white rounded p-3">
                        <div className="overflow-x-auto max-h-48 overflow-y-auto border rounded text-xs">
                          <table className="w-full">
                            <thead className="bg-gray-100 sticky top-0">
                              <tr>
                                <th className="p-1 text-right">שם</th>
                                <th className="p-1 text-right">גיל</th>
                                <th className="p-1 text-right">מגדר</th>
                              </tr>
                            </thead>
                            <tbody>
                              {getCurrentViewedSample().map(person => (
                                <tr key={person.id} className="border-t">
                                  <td className="p-1">{person.name.split(' ')[0]}</td>
                                  <td className="p-1">{person.age}</td>
                                  <td className="p-1">{person.gender}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Mini Chart */}
                      <div className="bg-white rounded p-3">
                        <div className="h-48">
                          {renderCustomChart(getCurrentViewedSample())}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Mentor Chat */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                      {gameState.aiMentor.messages.length === 0 && (
                        <div className="bg-blue-100 text-blue-800 p-3 rounded">
                          שלום! סיימנו את סיבוב {gameState.round}. הרווחת ₪{gameState.roundEarnings}!
                          <br /><br />
                          <strong>מה אתה חושב שאפשר ללמוד על הקהל שלנו? איפה הם גרים? מה הגיל שלהם?</strong>
                        </div>
                      )}
                      
                      {gameState.aiMentor.messages.map((message, index) => (
                        <div key={index} className={`p-3 rounded ${
                          message.type === 'ai' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-gray-100 text-gray-800 text-right'
                        }`}>
                          {message.text}
                        </div>
                      ))}
                      
                      {gameState.aiMentor.isTyping && (
                        <div className="bg-blue-50 text-blue-600 p-3 rounded">
                          המנטור חושב...
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={gameState.aiMentor.currentInput}
                        onChange={(e) => setGameState(prev => ({
                          ...prev,
                          aiMentor: { ...prev.aiMentor, currentInput: e.target.value }
                        }))}
                        onKeyPress={(e) => e.key === 'Enter' && sendToAIMentor()}
                        className="flex-1 p-3 border rounded-lg text-right"
                        placeholder="שאל את המנטור על הנתונים..."
                        disabled={gameState.aiMentor.isTyping}
                      />
                      <button
                        onClick={sendToAIMentor}
                        disabled={!gameState.aiMentor.currentInput.trim() || gameState.aiMentor.isTyping}
                        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
                      >
                        שלח
                      </button>
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={startNewRound}
                      disabled={!canProceedToNextRound()}
                      className={`px-8 py-4 rounded-lg font-semibold text-lg ${
                        canProceedToNextRound() 
                          ? 'bg-green-600 hover:bg-green-700 text-white' 
                          : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      }`}
                    >
                      {gameState.round >= gameState.maxRounds ? 'סיום המשחק' : 'סיבוב חדש'}
                    </button>
                    {!canProceedToNextRound() && (
                      <p className="text-sm text-gray-600 mt-2">
                        דבר עם המנטור עוד קצת לפני המעבר לסיבוב הבא! 
                        ({gameState.aiMentor.interactionCount}/2 שאלות)
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {gameState.round > 1 && (
          <div className="mt-8 bg-white rounded-lg shadow-lg p-4">
            <h4 className="font-bold mb-3 text-center">התקדמות</h4>
            <div className="flex justify-center space-x-2">
              {gameState.gameHistory.map((round, index) => (
                <div key={index} className="text-center">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <div className="text-xs mt-1">₪{round.earnings}</div>
                </div>
              ))}
              {Array.from({ length: gameState.maxRounds - gameState.gameHistory.length }, (_, i) => (
                <div key={`future-${i}`} className="text-center">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs">
                    {gameState.gameHistory.length + i + 1}
                  </div>
                  <div className="text-xs mt-1">₪0</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BoomPamCompleteGame;