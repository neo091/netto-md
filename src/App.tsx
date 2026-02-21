import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { open } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { sendNotification } from "@tauri-apps/plugin-notification";

function App() {
  const [content, setContent] = useState("");
  const [filePath, setFilePath] = useState<string | null>(null);
  const [onlyMD, setOnlyMD] = useState(false);

  // Cargar el último archivo abierto al iniciar
  useEffect(() => {
    const lastFile = localStorage.getItem("netto_last_file");
    if (lastFile) loadFile(lastFile);
  }, []);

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
    if (selected && typeof selected === "string") loadFile(selected);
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
      } catch (error) {
        console.error("Error al guardar:", error);
        alert("Error al guardar el archivo. Revisa la consola.");
      }
    }
  };

  return (
    <div className="h-screen bg-netto text-slate-200 overflow-hidden font-sans selection:bg-emerald-500/30">
      {!filePath ? (
        /* VISTA DE INICIO (CENTER BOTON) */
        <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-700">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-black text-white tracking-tighter mb-2">
              NETTO<span className="text-emerald-500 italic">MD</span>
            </h1>
            <p className="text-slate-400 font-medium uppercase text-xs tracking-[0.2em]">
              Markdown Editor for Linux
            </p>
          </div>

          <button
            onClick={handleOpen}
            className="glass group relative w-64 h-64 rounded-[2.5rem] flex flex-col items-center justify-center transition-all duration-500 hover:scale-105 hover:border-emerald-500/40 shadow-2xl active:scale-95"
          >
            <div className="bg-emerald-500/10 p-5 rounded-full mb-4 group-hover:bg-emerald-500/20 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10 text-emerald-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            </div>
            <span className="text-lg font-bold text-emerald-50">
              Abrir Archivo
            </span>
            <span className="text-xs text-slate-500 mt-1">.md solamente</span>
          </button>
        </div>
      ) : (
        /* VISTA EDITOR (LAYOUT PROFESIONAL) */
        <div className="h-full flex flex-col animate-in slide-in-from-bottom-4 duration-500">
          {/* Header tipo Tab-Bar Glassmorphism */}
          <header className="glass h-16 flex items-center justify-between px-6 z-20 mx-4 mt-4 rounded-2xl shadow-xl">
            <div className="flex items-center gap-4 overflow-hidden">
              <button
                onClick={() => setFilePath(null)}
                className="hover:bg-white/5 p-2 rounded-xl transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
              </button>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest leading-none mb-1">
                  Editando
                </span>
                <span className="text-sm font-medium truncate opacity-80 italic">
                  {filePath.split("/").pop()}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl text-sm font-black shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all active:scale-95 uppercase tracking-wider"
              >
                Guardar
              </button>

              <button
                onClick={() => {
                  setOnlyMD(!onlyMD);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl text-sm font-black shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all active:scale-95 uppercase tracking-wider"
              >
                {onlyMD ? "Ver texto" : "Solo MD"}
              </button>
            </div>
          </header>

          <main className="flex-1 flex gap-4 p-4 overflow-hidden">
            {/* Área de Escritura */}
            {!onlyMD && (
              <div className="flex-1 glass rounded-3xl overflow-hidden relative">
                <textarea
                  autoFocus
                  className="w-full h-full p-8 bg-transparent outline-none resize-none font-mono text-sm leading-relaxed text-slate-300 focus:text-white transition-colors"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Empieza a escribir magia en Markdown..."
                />
              </div>
            )}

            {/* Área de Previsualización */}
            <div className="flex-1 glass rounded-3xl overflow-y-auto p-8 custom-markdown">
              <article className="prose prose-invert prose-emerald max-w-none prose-headings:tracking-tight prose-a:text-emerald-400">
                <ReactMarkdown>{content}</ReactMarkdown>
              </article>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
