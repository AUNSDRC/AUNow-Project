import React, { useState, useRef } from 'react';
import { View, Image, TouchableOpacity, ScrollView } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

interface ImageCarouselProps {
  images: string[];
  width: number;
  height?: number;
}

export const ImageCarousel = ({ images, width, height = 240 }: ImageCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    if (roundIndex !== activeIndex) {
      setActiveIndex(roundIndex);
    }
  };

  const scrollToIndex = (index: number) => {
    if (index >= 0 && index < images.length) {
      scrollRef.current?.scrollTo({ x: index * width, animated: true });
      setActiveIndex(index);
    }
  };

  if (!images || images.length === 0) return null;

  return (
    <View className="relative rounded-2xl overflow-hidden border border-border-light dark:border-border-dark mb-3" style={{ width, height }}>
      {/* ScrollView for images */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={{ width, height }}
        // Very important: Stops the parent Post TouchableOpacity from swallowing swipe gestures
        onTouchStart={(e) => e.stopPropagation()} 
      >
        {images.map((img, idx) => (
          <Image
            key={idx}
            source={{ uri: img }}
            style={{ width, height }}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Left Arrow */}
      {activeIndex > 0 && (
        <TouchableOpacity 
          activeOpacity={0.8}
          onPress={(e) => { e.stopPropagation(); scrollToIndex(activeIndex - 1); }}
          className="absolute left-2 bg-black/60 rounded-full p-1.5 z-10"
          style={{ top: '50%', marginTop: -16 }}
        >
          <ChevronLeft size={20} color="#FFF" />
        </TouchableOpacity>
      )}

      {/* Right Arrow */}
      {activeIndex < images.length - 1 && (
        <TouchableOpacity 
          activeOpacity={0.8}
          onPress={(e) => { e.stopPropagation(); scrollToIndex(activeIndex + 1); }}
          className="absolute right-2 bg-black/60 rounded-full p-1.5 z-10"
          style={{ top: '50%', marginTop: -16 }}
        >
          <ChevronRight size={20} color="#FFF" />
        </TouchableOpacity>
      )}

      {/* Dots (Circle Slider) */}
      <View className="absolute bottom-3 w-full flex-row justify-center items-center z-10">
        {images.map((_, idx) => (
          <View 
            key={idx} 
            className={`h-1.5 rounded-full mx-1 ${idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/60'}`}
          />
        ))}
      </View>
    </View>
  );
};
