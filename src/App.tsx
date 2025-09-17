import Inspector from "./components/Inspector";

function App() {
  return (
    <div className="min-h-dvh">
      <div className="mx-auto w-full md:grid md:grid-cols-[320px_minmax(0,1fr)_244px]">
        <div className="hidden md:block bg-transparent"></div>
        <main className="min-h-dvh bg-[#2C2F48] min-w-0"></main>
        <Inspector />
      </div>
    </div>
  );
}

export default App;
