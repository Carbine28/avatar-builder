import { Button, Group, Modal, Textarea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useCallback, useEffect, useState } from "react";
import { useUnityContext } from "react-unity-webgl";
import { UnityReactEvents } from "../types/unityProtocol";

type UnityContext = ReturnType<typeof useUnityContext>;

type ExportModalProps = Pick<
  UnityContext,
  "addEventListener" | "removeEventListener"
>;

export default function ExportModal({
  addEventListener,
  removeEventListener,
}: ExportModalProps) {
  const [opened, { open, close }] = useDisclosure(false);
  const [jsonExport, setJsonExport] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy JSON");

  const handleExport = useCallback(
    (jsonCustomization: string) => {
      setJsonExport(jsonCustomization);
      setCopyLabel("Copy JSON");
      open();
    },
    [open],
  );

  useEffect(() => {
    addEventListener(UnityReactEvents.ExportCustomization, handleExport);

    return () => {
      removeEventListener(UnityReactEvents.ExportCustomization, handleExport);
    };
  }, [addEventListener, removeEventListener, handleExport]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonExport);
      setCopyLabel("Copied!");
    } catch {
      setCopyLabel("Copy failed");
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={close}
      title="Export customization"
      centered
      size="lg"
    >
      <Textarea
        label="Customization JSON"
        value={jsonExport}
        readOnly
        autosize
        minRows={10}
        maxRows={18}
        onFocus={(event) => event.currentTarget.select()}
      />

      <Group justify="flex-end" mt="md">
        <Button onClick={handleCopy} disabled={!jsonExport}>
          {copyLabel}
        </Button>
      </Group>
    </Modal>
  );
}
