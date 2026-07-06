import React, { useState } from 'react';
import Image from 'next/image';

// Tashkent tourist data
const tashkentData = {
  restaurants: [
    {
      name: "Central Asian Plov Center",
      cuisine: "Milliy taomlar",
      priceRange: "$$",
      averageCost: 15,
      address: "Osiyo ko'chasi, 1, Toshkent",
      description: "Eng yaxshi plov tayyorlaydigan markaz",
      bestDish: "Osh plov",
      recommendedTime: "Tushlik",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=300&fit=crop"
    },
    {
      name: "Chorsu Bistro",
      cuisine: "An'anaviy",
      priceRange: "$",
      averageCost: 8,
      address: "Chorsu bozori yaqini, Eski shahar",
      description: "An'anaviy o'zbek taomlari",
      bestDish: "Manti, lag'mon",
      recommendedTime: "Tushlik, kechki ovqat",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&h=300&fit=crop"
    },
    {
      name: "Afsona Restaurant",
      cuisine: "Milliy",
      priceRange: "$$$",
      averageCost: 25,
      address: "Amir Temur ko'chasi, 15",
      description: "Zamonaviy o'zbek taomlari",
      bestDish: "Samsa, shashlik",
      recommendedTime: "Kechki ovqat",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop"
    },
    {
      name: "Plato Restaurant",
      cuisine: "Yevropa + O'zbek",
      priceRange: "$$$$",
      averageCost: 40,
      address: "Mustaqillik maydoni, 4",
      description: "Yuqori darajadagi restoran",
      bestDish: "Beshbarmak",
      recommendedTime: "Kechki ovqat",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop"
    },
    {
      name: "Old City Tea House",
      cuisine: "Choyxona",
      priceRange: "$",
      averageCost: 5,
      address: "Khastimom ko'chasi, Eski shahar",
      description: "An'anaviy choyxona",
      bestDish: "Non, choy, qovurma non",
      recommendedTime: "Nonushta, peshin",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&h=300&fit=crop"
    },
    {
      name: "Tashkent Palace Restaurant",
      cuisine: "Luxury",
      priceRange: "$$$$$",
      averageCost: 60,
      address: "Xalqaro turizm ko'chasi, 3",
      description: "Hashamatli restoran",
      bestDish: "Lavash, kabyob",
      recommendedTime: "Kechki ovqat",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=300&fit=crop"
    }
  ],
  attractions: [
    {
      name: "Chorsu Bazaar",
      category: "Bozor",
      cost: 0,
      address: "Chorsu maydoni, Eski shahar",
      description: "Eng qadimiy va rang-barang bozor",
      recommendedDuration: "2-3 soat",
      bestTime: "Ertalab",
      image: "https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=500&h=300&fit=crop"
    },
    {
      name: "Khastimom Complex",
      category: "Tarixiy obida",
      cost: 5,
      address: "Khastimom ko'chasi",
      description: "Qadimiy me'moriy yodgorlik",
      recommendedDuration: "1-2 soat",
      bestTime: "Kechqurun",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&h=300&fit=crop"
    },
    {
      name: "Amir Temur Square",
      category: "Maydon",
      cost: 0,
      address: "Amir Temur ko'chasi, markaz",
      description: "Shahar markazi va yodgorlik",
      recommendedDuration: "1 soat",
      bestTime: "Har qanday vaqt",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500&h=300&fit=crop"
    },
    {
      name: "Tashkent TV Tower",
      category: "Ko'rgazmali",
      cost: 10,
      address: "Kichik halqa yo'li, 1",
      description: "Shahar panoramasi",
      recommendedDuration: "1-2 soat",
      bestTime: "Kechqurun",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=300&fit=crop"
    },
    {
      name: "State Museum of History",
      category: "Muzey",
      cost: 8,
      address: "Rashidov ko'chasi, 15",
      description: "O'zbekiston tarixi muzeyi",
      recommendedDuration: "2-3 soat",
      bestTime: "Ertalab",
      image: "https://images.unsplash.com/photo-1564399580075-5dfe19c205f9?w=500&h=300&fit=crop"
    },
    {
      name: "Japanese Garden",
      category: "Park",
      cost: 3,
      address: "Bog'ishamol ko'chasi",
      description: "Yaponiya uslubidagi bog'",
      recommendedDuration: "1-2 soat",
      bestTime: "Peshin",
      image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=500&h=300&fit=crop"
    }
  ],
  foodSchedule: {
    nonushta: [
      { dish: "Non va choy", cost: 2, description: "An'anaviy nonushta" },
      { dish: "Qovurma non", cost: 3, description: "Issiq nonushta" },
      { dish: "Sut va non", cost: 4, description: "Sog'lom nonushta" },
      { dish: "Muzqaymoq", cost: 5, description: "Shirinlik" }
    ],
    tushlik: [
      { dish: "Plov", cost: 15, description: "O'zbek milliy taomi" },
      { dish: "Lag'mon", cost: 10, description: "Handmade lag'mon" },
      { dish: "Manti", cost: 12, description: "Bug'duch manti" },
      { dish: "Shashlik", cost: 18, description: "Go'sht shashlik" }
    ],
    peshin: [
      { dish: "Samsa", cost: 3, description: "Issiq samsa" },
      { dish: "Choy va non", cost: 2, description: "Choyxona" },
      { dish: "Qozon kabob", cost: 15, description: "Maxsus taom" }
    ],
    kechki_ovqat: [
      { dish: "Beshbarmak", cost: 20, description: "Qozoq taomi" },
      { dish: "Dolma", cost: 12, description: "Bolg'ar dolmasi" },
      { dish: "Kabob", cost: 15, description: "Turli xil kaboblar" },
      { dish: "Shorva", cost: 8, description: "Issiq sho'rva" }
    ]
  }
};

export default function Home() {
  const [budget, setBudget] = useState('');
  const [duration, setDuration] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const [step, setStep] = useState(1);

  const calculateRecommendations = () => {
    const budgetNum = parseInt(budget);
    const durationNum = parseInt(duration);
    
    if (!budgetNum || !durationNum) return;

    const dailyBudget = budgetNum / durationNum;
    const days = durationNum;

    // Calculate affordable restaurants
    const affordableRestaurants = tashkentData.restaurants.filter(
      r => r.averageCost <= dailyBudget * 0.4
    );

    // Calculate affordable attractions
    const affordableAttractions = tashkentData.attractions.filter(
      a => a.cost <= dailyBudget * 0.2
    );

    // Generate daily meal plan
    const dailyMealPlan = [];
    const mealTypes = ['nonushta', 'tushlik', 'peshin', 'kechki_ovqat'];
    
    for (let day = 1; day <= Math.min(days, 7); day++) {
      const dayPlan = {
        day,
        meals: {}
      };
      
      mealTypes.forEach(mealType => {
        const availableMeals = tashkentData.foodSchedule[mealType].filter(
          m => m.cost <= dailyBudget * 0.15
        );
        if (availableMeals.length > 0) {
          dayPlan.meals[mealType] = availableMeals[Math.floor(Math.random() * availableMeals.length)];
        }
      });
      
      dailyMealPlan.push(dayPlan);
    }

    // Calculate total estimated cost
    const estimatedFoodCost = dailyMealPlan.reduce((sum, day) => {
      return sum + Object.values(day.meals).reduce((s, meal) => s + meal.cost, 0);
    }, 0);

    const estimatedAttractionCost = affordableAttractions.reduce((sum, a) => sum + a.cost, 0) * Math.min(days, 3);
    const estimatedRestaurantCost = affordableRestaurants.length > 0 
      ? affordableRestaurants[0].averageCost * days * 0.5 
      : 0;

    const totalEstimated = estimatedFoodCost + estimatedAttractionCost + estimatedRestaurantCost;

    setRecommendations({
      dailyBudget,
      days,
      affordableRestaurants,
      affordableAttractions,
      dailyMealPlan,
      estimatedFoodCost,
      estimatedAttractionCost,
      estimatedRestaurantCost,
      totalEstimated,
      remainingBudget: budgetNum - totalEstimated
    });

    setStep(3);
  };

  const reset = () => {
    setBudget('');
    setDuration('');
    setRecommendations(null);
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <header className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&h=400&fit=crop')] bg-cover bg-center opacity-30"></div>
          <div className="relative z-10 text-center py-16 px-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              🕌 Toshkent Turist Yo'riqnoma
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Byudjetingizga mos tarzda Toshkentda sayohat rejasini tuzing
            </p>
            <div className="mt-6 flex justify-center gap-4 flex-wrap">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 text-white">
                🍽️ 6+ Restoran
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 text-white">
                🏛️ 6+ Joylar
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 text-white">
                📅 Kunlik reja
              </div>
            </div>
          </div>
        </header>

        {step === 1 && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="text-center mb-8">
              <div className="inline-block bg-indigo-100 rounded-full p-4 mb-4">
                <span className="text-4xl">💰</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Byudjetni tanlang
              </h2>
              <p className="text-gray-600">Sizing sayohat byudjetingizni kiriting</p>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3 text-lg">
                Sizing byudjetingiz ($):
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">$</span>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Masalan: 1000"
                  className="w-full pl-12 pr-4 py-4 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none text-lg transition-all"
                />
              </div>
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!budget}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 disabled:from-gray-300 disabled:to-gray-400 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Davom etish →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="text-center mb-8">
              <div className="inline-block bg-purple-100 rounded-full p-4 mb-4">
                <span className="text-4xl">📅</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Sayohat muddatini tanlang
              </h2>
              <p className="text-gray-600">Qancha kun qolasiz</p>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3 text-lg">
                Sayohat muddati:
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none text-lg transition-all bg-white"
              >
                <option value="">Tanlang</option>
                <option value="1">1 kun</option>
                <option value="3">3 kun</option>
                <option value="5">5 kun</option>
                <option value="7">1 hafta (7 kun)</option>
                <option value="10">10 kun</option>
                <option value="14">2 hafta (14 kun)</option>
              </select>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-100 text-gray-800 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-1"
              >
                ← Orqaga
              </button>
              <button
                onClick={calculateRecommendations}
                disabled={!duration}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 disabled:from-gray-300 disabled:to-gray-400 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Hisoblash →
              </button>
            </div>
          </div>
        )}

        {step === 3 && recommendations && (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-[1.01] transition-transform duration-300">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-4xl font-bold text-gray-800 mb-2">
                    Sizning rejangiz
                  </h2>
                  <p className="text-gray-600">Shaxsiy sayohat rejangiz</p>
                </div>
                <button
                  onClick={reset}
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  🔄 Qayta hisoblash
                </button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl border-2 border-indigo-200 transform hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">💵</span>
                    <p className="text-gray-600 font-semibold">Kunlik byudjet</p>
                  </div>
                  <p className="text-4xl font-bold text-indigo-600">
                    ${recommendations.dailyBudget.toFixed(0)}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border-2 border-green-200 transform hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">📅</span>
                    <p className="text-gray-600 font-semibold">Sayohat muddati</p>
                  </div>
                  <p className="text-4xl font-bold text-green-600">
                    {recommendations.days} kun
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border-2 border-purple-200 transform hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">💰</span>
                    <p className="text-gray-600 font-semibold">Taxminiy xarajat</p>
                  </div>
                  <p className="text-4xl font-bold text-purple-600">
                    ${recommendations.totalEstimated.toFixed(0)}
                  </p>
                </div>
              </div>

              {recommendations.remainingBudget > 0 && (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-2xl border-2 border-yellow-200 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">✨</span>
                    <p className="text-yellow-800 text-lg">
                      Qolgan byudjet: <strong className="text-2xl">${recommendations.remainingBudget.toFixed(0)}</strong> - 
                      Qo'shimcha xaridlar uchun
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <span className="text-4xl">🍽️</span>
                Tavsiya etilgan restoranlar
              </h3>
              {recommendations.affordableRestaurants.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {recommendations.affordableRestaurants.map((restaurant, index) => (
                    <div key={index} className="bg-gradient-to-br from-indigo-50 to-white border-2 border-indigo-100 rounded-2xl overflow-hidden hover:border-indigo-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={restaurant.image} 
                          alt={restaurant.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-indigo-600">
                          {restaurant.priceRange}
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-indigo-900 mb-2">
                          {restaurant.name}
                        </h4>
                        <p className="text-gray-600 mb-4">{restaurant.description}</p>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2">
                            <span className="text-lg">🍴</span>
                            <span className="font-semibold">Taom turi:</span>
                            <span>{restaurant.cuisine}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">💰</span>
                            <span className="font-semibold">Narx:</span>
                            <span>${restaurant.averageCost}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">📍</span>
                            <span className="font-semibold">Manzil:</span>
                            <span className="text-gray-600">{restaurant.address}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">⭐</span>
                            <span className="font-semibold">Eng yaxshi taom:</span>
                            <span>{restaurant.bestDish}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">⏰</span>
                            <span className="font-semibold">Vaqt:</span>
                            <span>{restaurant.recommendedTime}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                  <span className="text-6xl mb-4 block">😔</span>
                  <p className="text-gray-600 text-lg">
                    Kechirasiz, byudjetingizga mos restoran topilmadi. Byudjetni oshiring.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <span className="text-4xl">🏛️</span>
                Tashrif buyurish joylari
              </h3>
              {recommendations.affordableAttractions.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {recommendations.affordableAttractions.map((attraction, index) => (
                    <div key={index} className="bg-gradient-to-br from-green-50 to-white border-2 border-green-100 rounded-2xl overflow-hidden hover:border-green-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={attraction.image} 
                          alt={attraction.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-green-600">
                          {attraction.cost === 0 ? 'Bepul' : `$${attraction.cost}`}
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-green-900 mb-2">
                          {attraction.name}
                        </h4>
                        <p className="text-gray-600 mb-4">{attraction.description}</p>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2">
                            <span className="text-lg">📂</span>
                            <span className="font-semibold">Kategoriya:</span>
                            <span>{attraction.category}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">💰</span>
                            <span className="font-semibold">Kirish:</span>
                            <span>{attraction.cost === 0 ? 'Bepul' : `$${attraction.cost}`}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">📍</span>
                            <span className="font-semibold">Manzil:</span>
                            <span className="text-gray-600">{attraction.address}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">⏱️</span>
                            <span className="font-semibold">Vaqt:</span>
                            <span>{attraction.recommendedDuration}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-lg">⏰</span>
                            <span className="font-semibold">Eng yaxshi vaqt:</span>
                            <span>{attraction.bestTime}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                  <span className="text-6xl mb-4 block">😔</span>
                  <p className="text-gray-600 text-lg">
                    Kechirasiz, byudjetingizga mos joylar topilmadi.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <span className="text-4xl">📅</span>
                Kunlik ovqatlanish rejasi
              </h3>
              <div className="space-y-6">
                {recommendations.dailyMealPlan.map((dayPlan) => (
                  <div key={dayPlan.day} className="bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 rounded-2xl p-6 hover:border-orange-300 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                        {dayPlan.day}
                      </div>
                      <h4 className="text-xl font-bold text-orange-900">
                        {dayPlan.day}-kun
                      </h4>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {dayPlan.meals.nonushta && (
                        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-xl border border-yellow-200 hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">🌅</span>
                            <p className="font-bold text-yellow-800">Nonushta</p>
                          </div>
                          <p className="text-gray-700 font-semibold">{dayPlan.meals.nonushta.dish}</p>
                          <p className="text-sm text-yellow-600 font-medium">${dayPlan.meals.nonushta.cost}</p>
                        </div>
                      )}
                      {dayPlan.meals.tushlik && (
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200 hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">☀️</span>
                            <p className="font-bold text-orange-800">Tushlik</p>
                          </div>
                          <p className="text-gray-700 font-semibold">{dayPlan.meals.tushlik.dish}</p>
                          <p className="text-sm text-orange-600 font-medium">${dayPlan.meals.tushlik.cost}</p>
                        </div>
                      )}
                      {dayPlan.meals.peshin && (
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">🌤️</span>
                            <p className="font-bold text-blue-800">Peshin</p>
                          </div>
                          <p className="text-gray-700 font-semibold">{dayPlan.meals.peshin.dish}</p>
                          <p className="text-sm text-blue-600 font-medium">${dayPlan.meals.peshin.cost}</p>
                        </div>
                      )}
                      {dayPlan.meals.kechki_ovqat && (
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200 hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">🌙</span>
                            <p className="font-bold text-purple-800">Kechki ovqat</p>
                          </div>
                          <p className="text-gray-700 font-semibold">{dayPlan.meals.kechki_ovqat.dish}</p>
                          <p className="text-sm text-purple-600 font-medium">${dayPlan.meals.kechki_ovqat.cost}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 text-white transform hover:scale-[1.01] transition-transform duration-300">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">💡</span>
                <h3 className="text-2xl font-bold">Qo'shimcha maslahatlar</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
                  <p className="flex items-start gap-2">
                    <span className="text-xl">🏪</span>
                    <span>Ertalab Chorsu bozoriga borib, yangi mahsulotlar xarid qiling</span>
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
                  <p className="flex items-start gap-2">
                    <span className="text-xl">🍚</span>
                    <span>Tush paytida plov tanovul qiling - bu O'zbekistonning milliy taomi</span>
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
                  <p className="flex items-start gap-2">
                    <span className="text-xl">🏛️</span>
                    <span>Kechqurun Khastimom majmuasida sayr qiling</span>
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors">
                  <p className="flex items-start gap-2">
                    <span className="text-xl">💧</span>
                    <span>Har doim suv iching, issiq ob-havo tufayli</span>
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors md:col-span-2">
                  <p className="flex items-start gap-2">
                    <span className="text-xl">🗺️</span>
                    <span>Manzillarni oldindan rejalashtiring</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
