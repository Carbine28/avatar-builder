
import { Button, Group, Modal, Textarea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useUnityContext } from "react-unity-webgl";
import {
  UnityReactEvents,
  UnityReactMethods,
  UnityReactObjects,
} from "../types/unityProtocol";

type UnityContext = ReturnType<typeof useUnityContext>;

type ImportModalProps = Pick<
  UnityContext,
  "addEventListener" | "removeEventListener" | "sendMessage" | "isLoaded"
>;

export default function ImportModal({
  addEventListener,
  removeEventListener,
  sendMessage,
  isLoaded,
}: ImportModalProps) {
  const [opened, { open, close }] = useDisclosure(false);
  const [jsonImport, setJsonImport] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleOpen = useCallback(() => {
    setError(null);
    open();
  }, [open]);

  useEffect(() => {
    addEventListener(UnityReactEvents.OpenImportModal, handleOpen);

    return () => {
      removeEventListener(UnityReactEvents.OpenImportModal, handleOpen);
    };
  }, [addEventListener, removeEventListener, handleOpen]);

  const handleClose = () => {
    setError(null);
    close();
  };

  const handleImport = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      JSON.parse(jsonImport);
    } catch {
      setError("Enter valid JSON before importing.");
      return;
    }

    if (!isLoaded) {
      setError("The game is still loading. Please try again in a moment.");
      return;
    }

    sendMessage(
      UnityReactObjects.Bridge,
      UnityReactMethods.ImportCustomization,
      jsonImport,
    );
    setJsonImport("");
    handleClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Import customization"
      centered
      size="lg"
    >
      <form onSubmit={handleImport}>
        <Textarea
          label="Customization JSON"
          placeholder="Paste your customization JSON here"
          value={jsonImport}
          onChange={(event) => {
            setJsonImport(event.currentTarget.value);
            setError(null);
          }}
          error={error}
          autosize
          minRows={10}
          maxRows={18}
          autoFocus
        />

        <Group justify="flex-end" mt="md">
          <Button type="submit" disabled={!jsonImport.trim() || !isLoaded}>
            Import
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
