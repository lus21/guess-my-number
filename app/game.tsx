import { useLocalSearchParams, router } from "expo-router";
import GameScreen from "../screens/GameScreen";
import ScreenWrapper from "@/components/ScreenWrapper";

const Game = () => {
  const { userNumber } = useLocalSearchParams<{ userNumber: string }>();

  function gameOverHandler(rounds: number) {
    router.replace({
      pathname: "/game-over",
      params: { userNumber, rounds: rounds.toString() },
    });
  }

  return (
    <ScreenWrapper>
      <GameScreen
        userNumber={parseInt(userNumber)}
        onGameOver={gameOverHandler}
      />
    </ScreenWrapper>
  );
};

export default Game;
