import { useState } from "react";

import { open } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { sendNotification } from "@tauri-apps/plugin-notification";

type State = "new" | "edit" | "none";

export default function useMd() {
  const [content, setContent] = useState("");
  const [filePath, setFilePath] = useState<string | null>(null);
  const [state, setState] = useState<State>("none");
  const [preview, setPreview] = useState<boolean>(false);

  const loadFile = async (path: string) => {
    try {
      const text = await readTextFile(path);
      setContent(text);
      setFilePath(path);
      localStorage.setItem("netto_last_file", path);
    } catch (e) {
      localStorage.removeItem("netto_last_file");
    }
  };

  const handleOpen = async () => {
    const selected = await open({
      multiple: false,
      filters: [{ name: "Markdown", extensions: ["md"] }],
    });
    if (selected && typeof selected === "string") {
      loadFile(selected);
      setState("edit");
    }
  };

  const handleSave = async () => {
    if (filePath) {
      try {
        await writeTextFile(filePath, content);
        // Si llega aquí, es que guardó bien. Lanzamos notificación:
        await sendNotification({
          title: "Netto MD",
          body: "Archivo guardado correctamente ✅",
        });
        alert("Archivo guardado correctamente ✅");
      } catch (error) {
        console.error("Error al guardar:", error);
        alert("Error al guardar el archivo. Revisa la consola.");
      }
    }
  };

  const handleNew = () => {
    if (state === "new") return;
    setContent("## new file");
    setState("new");
  };

  return {
    preview,
    content,
    filePath,
    state,

    setState,
    setPreview,
    setContent,

    handleNew,
    handleOpen,
    handleSave,
  };
}
