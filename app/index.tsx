import ScreenWrapper from "@/components/ScreenWrapper";
import StartGameScreen from "../screens/StartGameScreen";
import { router } from "expo-router";

const Index = () => {
  function pickedNumberHandler(n: number) {
    router.push({
      pathname: "/game",
      params: { userNumber: n.toString() },
    });
  }

  return (
    <ScreenWrapper>
      <StartGameScreen onPickNumber={pickedNumberHandler} />
    </ScreenWrapper>
  );
};

export default Index;
