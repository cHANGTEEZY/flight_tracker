import React from "react";
import { StyleSheet, Switch, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "@/components/ui/text";
import { useTheme } from "@/components/theme-provider";

const Settings = () => {
  const { isDark, setTheme } = useTheme();

  return (
    <SafeAreaView className="flex-1 px-4 py-6 bg-background">
      <View className="flex-row items-center justify-between">
        <Text className="text-lg font-medium">Dark mode</Text>
        <Switch
          value={isDark}
          onValueChange={(value) => setTheme(value ? "dark" : "light")}
        />
      </View>
    </SafeAreaView>
  );
};

export default Settings;

const styles = StyleSheet.create({});
