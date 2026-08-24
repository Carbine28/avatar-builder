import type { UnityMessageParameter } from "react-unity-webgl";
import { UnityReactObjects, UnityReactMethods } from "../types/unityProtocol";

export function useUnityBridge(
    sendMessage: (gameobjectName: string, methodName: string, parameter?: UnityMessageParameter) => void,
    isLoaded: boolean
)
{
    const setRandomTextMessage = () => {
        if(!isLoaded)
            return;
        sendMessage(UnityReactObjects.Bridge, UnityReactMethods.SetText, `Hey with random id: ${Math.random()}`);
    }

    return {
        setRandomTextMessage
    }
}