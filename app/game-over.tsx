import { useLocalSearchParams, router } from "expo-router";
import GameOverScreen from "../screens/GameOverScreen";
import ScreenWrapper from "@/components/ScreenWrapper";

const GameOver = () => {
  const { userNumber, rounds } = useLocalSearchParams();

  return (
    <ScreenWrapper>
      <GameOverScreen
        userNumber={parseInt(userNumber as string)}
        roundsNumber={parseInt(rounds as string)}
        onStartNewGame={() => router.replace("/")}
      />
    </ScreenWrapper>
  );
};

export default GameOver;
