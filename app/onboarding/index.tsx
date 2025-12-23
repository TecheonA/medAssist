import { useOnboardingStore } from "@/store/onboardingStore";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    title: "Add Medications",
    description: "Store your medications and manage them easily.",
    image: require("@/assets/images/takeMed.jpg"),
  },
  {
    id: "2",
    title: "Get Timely Reminders",
    description: "Never forget your doses again with alerts.",
    image: require("@/assets/images/reminder3.jpg"),
  },
  {
    id: "3",
    title: "Track Your Health",
    description: "View monthly adherence and stay consistent.",
    image: require("@/assets/images/trackMed.jpeg"),
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { markAsSeen } = useOnboardingStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false }
  );

  useEffect(() => {
    const listener = scrollX.addListener(({ value }) => {
      const index = Math.round(value / width);
      setCurrentIndex(index);
    });
    return () => scrollX.removeListener(listener);
  }, []);

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      await finishOnboarding();
    }
  };

  const finishOnboarding = async () => {
    await markAsSeen();
    router.replace("/(auth)/signup");
  };

  const renderItem = ({ item }: any) => (
    <View style={{ width, height }}>
      <ImageBackground
        source={item.image}
        style={{ flex: 1 }}
        resizeMode="cover"
        blurRadius={0.2}    // 💡 Adds background blur
      >
        {/* Dark overlay for readability */}
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.35)",
            justifyContent: "flex-end",
          }}
        >
          {/* Bottom white section */}
          <View
            style={{
              backgroundColor: "#fff",
              paddingTop:10,
              paddingLeft:10, paddingRight:8,
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
              minHeight: height * 0.47,
              alignItems: "center",
              
              
            }}
          >
            <Text
              style={{
                fontSize: 28,
                fontWeight: "700",
                textAlign: "center",
                marginBottom: 10,
                color: "#000",
                
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                fontSize: 16,
                color: "#666",
                textAlign: "center",
                lineHeight: 22,
                marginRight:18
              }}
            >
              {item.description}
            </Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );

  const renderDots = () => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 20,
      }}
    >
      {slides.map((_, i) => {
        const dotWidth = scrollX.interpolate({
          inputRange: [(i - 1) * width, i * width, (i + 1) * width],
          outputRange: [8, 18, 8],
          extrapolate: "clamp",
        });
        const opacity = scrollX.interpolate({
          inputRange: [(i - 1) * width, i * width, (i + 1) * width],
          outputRange: [0.3, 1, 0.3],
          extrapolate: "clamp",
        });

        return (
          <Animated.View
            key={i}
            style={{
              height: 8,
              width: dotWidth,
              borderRadius: 4,
              backgroundColor: "#0066CC",
              marginHorizontal: 5,
              opacity,
            }}
          />
        );
      })}
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onScroll={handleScroll}
        scrollEnabled={false} // Prevent manual swipe
      />

      {renderDots()}

      {/* Navigation buttons */}
      <View
        style={{
          position: "absolute",
          bottom: 40,
          width: "100%",
          paddingHorizontal: 25,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Skip button */}
        {currentIndex < slides.length - 1 && (
          <TouchableOpacity onPress={finishOnboarding}>
            <Text style={{ fontSize: 16, color: "#555" }}>Skip</Text>
          </TouchableOpacity>
        )}

        {/* Next / Get Started */}
        <TouchableOpacity
          onPress={handleNext}
          style={{
            backgroundColor: "#0066CC",
            paddingVertical: 15,
            paddingHorizontal: 24,
            borderRadius: 12,
          }}
        >
          <Text
            style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}
          >
            {currentIndex === slides.length - 1 ? "Get Started" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
