// app/(tabs)/home.tsx
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <View className="flex-1 bg-background">
      <SafeAreaView className="flex-1">
        <Text className="font-bold text-red-50">Hello World</Text>
        <Button
          className=""
          variant="ghost"
          onPress={() => console.log("hello")}
        >
          <Text className="text-red-400">hello</Text>
        </Button>
      </SafeAreaView>
    </View>
  );
};

export default Home;
