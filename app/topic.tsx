import { useColorScheme } from "@/hooks/useColorScheme";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { Colors } from "../constants/theme";

export default function TopicScreen() {
  const { title } = useLocalSearchParams();

  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const question = {
    text: "Osmanlı Devleti kaç yılında kurulmuştur?",
    options: ["1299", "1453", "1071", "1923"],
    answer: "1299",
  };

  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    setSelected(option);

    if (option === question.answer) {
      Alert.alert("Tebrikler 🎉", "Doğru cevap!");
    } else {
      Alert.alert("Yanlış ❌", "Tekrar dene.");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        padding: 20,
      }}
    >
      {/* Konu Başlığı */}
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          color: theme.primary,
        }}
      >
        {title}
      </Text>

      {/* Soru */}
      <Text
        style={{
          marginTop: 50,
          marginBottom: 30,
          fontSize: 20,
          lineHeight: 30,
          color: theme.text,
          fontWeight: "600",
        }}
      >
        {question.text}
      </Text>

      {/* Şıklar */}
      {question.options.map((option) => {
        const isSelected = selected === option;
        const isCorrect = option === question.answer;

        let circleColor = theme.border;

        if (isSelected && isCorrect) {
          circleColor = theme.primary;
        } else if (isSelected && !isCorrect) {
          circleColor = theme.wrong;
        }

        return (
          <Pressable
            key={option}
            onPress={() => handleSelect(option)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 16,
              borderRadius: 14,
              marginBottom: 12,
              backgroundColor:
                colorScheme === "dark"
                  ? "rgba(255,255,255,0.08)"
                  : "#F5F5F5",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: theme.text,
                flex: 1,
              }}
            >
              {option}
            </Text>

            {/* Sağdaki Yuvarlak */}
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                borderWidth: 2,
                borderColor: circleColor,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isSelected && (
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: circleColor,
                  }}
                />
              )}
            </View>
          </Pressable>
        );
      })}

            {/* AI Butonu */}
      <Pressable
        onPress={() =>
          Alert.alert("AI ile Soru Sor")
        }
        style={{
          marginTop: 40,
          backgroundColor: theme.primary,
          paddingVertical: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          AI ile Soru Sor
        </Text>
      </Pressable>

      <Pressable
        onPress={() =>
          Alert.alert("Sıradaki Soru Getir")
        }
        style={{
          marginTop: 40,
          backgroundColor: theme.primary,
          paddingVertical: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          Sıradaki Soru
        </Text>
      </Pressable>
    </View>
  );
}