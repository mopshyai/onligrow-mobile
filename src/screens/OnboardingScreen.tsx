import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Transform Your Future',
    description: 'Engage with top-tier career guidance tailored specifically for you.',
    icon: 'school'
  },
  {
    id: 2,
    title: 'Gamified Learning',
    description: 'Earn points, climb the leaderboard, and unlock real-world achievements.',
    icon: 'emoji-events'
  },
  {
    id: 3,
    title: 'Vibrant Community',
    description: 'Connect with peers and mentors in dynamic discussion groups.',
    icon: 'groups'
  }
];

export const OnboardingScreen = ({ navigation }: any) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const x = event.nativeEvent.contentOffset.x;
    const index = Math.round(x / width);
    if (index !== currentIndex) setCurrentIndex(index);
  };

  const goToNextSlide = () => {
    if (currentIndex < slides.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentIndex + 1) * width, animated: true });
    } else {
      void AsyncStorage.setItem('alreadyLaunched', 'true');
      navigation.replace('Auth');
    }
  };

  return (
    <View className="flex-1 bg-surface-container-lowest">
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((slide, index) => (
          <View key={slide.id} style={{ width }} className="flex-1 items-center justify-center px-8">
            <LinearGradient
              colors={['#531ad0', '#feae2c']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="w-40 h-40 rounded-full items-center justify-center mb-10 shadow-lg elevation-4"
            >
              <View className="w-36 h-36 bg-surface-container-lowest rounded-full items-center justify-center">
                <MaterialIcons name={slide.icon} size={64} color="#531ad0" />
              </View>
            </LinearGradient>

            <Text className="text-3xl font-headlineExtra text-on-surface mb-4 text-center">
              {slide.title}
            </Text>
            <Text className="text-base font-body text-on-surface-variant text-center px-4 leading-relaxed">
              {slide.description}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Footer Controls */}
      <View className="absolute bottom-16 left-0 right-0 px-8 flex-row items-center justify-between pointer-events-box-none">
        <View className="flex-row gap-2 pointer-events-none">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-6 bg-primary' : 'w-2 bg-outline-variant/30'
              }`}
            />
          ))}
        </View>

        <TouchableOpacity
          onPress={goToNextSlide}
          className="bg-primary px-8 py-4 rounded-full flex-row items-center gap-2 shadow-sm elevation-2"
        >
          <Text className="text-white font-bodyBold">
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          {currentIndex !== slides.length - 1 && (
            <MaterialIcons name="arrow-forward" size={20} color="white" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};
