import ReactMarkdown from "react-markdown";
import useMd from "./hooks/useMd";
function App() {
  const {
    handleNew,
    handleOpen,
    handleSave,
    setState,
    setPreview,
    setContent,
    state,
    filePath,
    preview,
    content,
  } = useMd();

  return (
    <div className="h-screen bg-netto text-slate-200 overflow-hidden font-sans selection:bg-emerald-500/30">
      <div className="flex h-full">
        <div className="min-w-50">
          <div>
            <a
              onClick={handleNew}
              href="#"
              className="p-2 text-xl hover:bg-emerald-500 w-full block text-white font-bold"
            >
              Nuevo
            </a>

            <a
              onClick={handleOpen}
              href="#"
              className="p-2 text-xl hover:bg-emerald-500 w-full block text-white font-bold"
            >
              Abrir
            </a>
          </div>
        </div>
        <div className="flex-1 bg-emerald-500/5">
          {state != "none" && (
            <div className="h-full flex flex-col">
              <header className="glass h-16 flex items-center justify-between px-6 z-20 mx-4 mt-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-4 overflow-hidden">
                  <button
                    onClick={() => setState("none")}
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
                      {state === "edit" ? "Editando" : "Nuevo"}
                    </span>
                    <span className="text-sm font-medium truncate opacity-80 italic">
                      {state === "new" ? "NuevoMD.md" : filePath}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (state === "edit") handleSave();
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl text-sm font-black shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all active:scale-95 uppercase tracking-wider"
                  >
                    Guardar
                  </button>

                  <button
                    onClick={() => {
                      setPreview((prev) => !prev);
                    }}
                    className={`bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl text-sm font-black shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all active:scale-95 uppercase tracking-wider`}
                  >
                    Previsualizar
                  </button>
                </div>
              </header>

              <main className="flex-1 flex gap-4 p-4 overflow-hidden">
                <div className="flex-1 glass rounded-3xl overflow-hidden relative">
                  <textarea
                    autoFocus
                    className="w-full h-full p-8 bg-transparent outline-none resize-none font-mono text-sm leading-relaxed text-slate-300 focus:text-white transition-colors"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Empieza a escribir magia en Markdown..."
                  />
                </div>

                {preview && (
                  <div className="flex-1 glass rounded-3xl overflow-y-auto p-8 custom-markdown">
                    <article className="prose prose-invert prose-emerald max-w-none prose-headings:tracking-tight prose-a:text-emerald-400">
                      <ReactMarkdown>{content}</ReactMarkdown>
                    </article>
                  </div>
                )}
              </main>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
