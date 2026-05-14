import { useColorScheme } from "@/hooks/useColorScheme";
import { router } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { Colors } from "../constants/theme";

const topics = [
  "İslamiyet Öncesi Türk Tarihi",
  "İslamiyet Öncesi Türk Kültür ve Uygarlığı",
  "Türk-İslam Tarihi",
  "Türk-İslam Kültür ve Uygarlığı",
  "Türkiye Tarihi (Anadolu Selçuklu)",
  "Türkiye Tarihi Kültür ve Uygarlık",
  "Osmanlı Tarihi",
  "Osmanlı Kültür ve Uygarlığı",
  "Kurtuluş Savaşı Hazırlık Dönemi",
  "Kurtuluş Savaşı Cepheleri",
  "Devrim Tarihi",
  "Atatürk Dönemi İç ve Dış Politika",
  "Atatürk İlkeleri",
  "Çağdaş Türk ve Dünya Tarihi",
];

export default function HistoryScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        padding: 16,
      }}
    >
      <FlatList
        data={topics}
        keyExtractor={(item) => item}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/topic",
                params: { title: item },
              })
            }
            style={{
              width: "48%",
              backgroundColor: theme.historyCard,
              padding: 16,
              borderRadius: 16,
              marginBottom: 16,
              minHeight: 120,
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: "#660012",
                fontWeight: "600",
                fontSize: 14,
                textAlign: "center",
              }}
            >
              {item}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}