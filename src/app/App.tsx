import "./App.css";

import { useEffect, useState } from "react";
import { Unity, useUnityContext } from "react-unity-webgl";
import ExportModal from "../components/ExportModal";
import ImportModal from "../components/ImportModal";
import ToastWrapper from "../components/ToastWrapper";

const unityBase = `${import.meta.env.BASE_URL}unity/Build`;

export default function App() {
  const {
    unityProvider,
    addEventListener,
    removeEventListener,
    sendMessage,
    isLoaded,
    loadingProgression,
  } = useUnityContext({
    loaderUrl: `${unityBase}/unity.loader.js`,
    dataUrl: `${unityBase}/unity.data.br`,
    frameworkUrl: `${unityBase}/unity.framework.js.br`,
    codeUrl: `${unityBase}/unity.wasm.br`,
  });

  const loadingPercentage = Math.round(loadingProgression * 100);

  const [devicePixelRatio, setDevicePixelRatio] = useState(
    window.devicePixelRatio
  );

  useEffect(() => {
      const updateDevicePixelRatio = function () {
        setDevicePixelRatio(window.devicePixelRatio);
      };

      const mediaMatcher = window.matchMedia(
        `screen and (resolution: ${devicePixelRatio}dppx)`
      );

      mediaMatcher.addEventListener("change", updateDevicePixelRatio);

    return () => {
      mediaMatcher.removeEventListener("change", updateDevicePixelRatio);
    };

  }, [addEventListener, removeEventListener, devicePixelRatio ])

  return (
    <div className="app-shell">
        <header className="app-header">
          
        </header>
        <ToastWrapper/>
        <ImportModal
          addEventListener={addEventListener}
          removeEventListener={removeEventListener}
          sendMessage={sendMessage}
          isLoaded={isLoaded}
        />
        <ExportModal
          addEventListener={addEventListener}
          removeEventListener={removeEventListener}
        />
        <main className="game-shell">
          {isLoaded === false && (
            <div className="loading-overlay">
              <p>Loading... ({loadingPercentage}%)</p>
            </div>
          )}
            <Unity
                unityProvider={unityProvider}
                devicePixelRatio={devicePixelRatio}
                matchWebGLToCanvasSize={true}
                style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                }}
            />
        </main>
    </div>
  );
}
