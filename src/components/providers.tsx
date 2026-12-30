import SocketContextProvider from "@/contexts/socketio";
import Preloader from "./preloader";
import MotionPreferences from "./motion-preferences";
import { TooltipProvider } from "./ui/tooltip";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <MotionPreferences>
      <Preloader>
        <SocketContextProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </SocketContextProvider>
      </Preloader>
    </MotionPreferences>
  );
};
