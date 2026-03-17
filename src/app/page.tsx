import ScrollyCanvas from '@/components/ScrollyCanvas';
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <ScrollyCanvas />
      <Projects />
      
      {/* Footer */}
      <footer className="py-20 px-4 text-center border-t border-white/5 bg-black">
        <p className="text-zinc-600 font-mono text-sm tracking-widest uppercase">
          © 2026 Juan Pablo Aristizábal · Creative Developer
        </p>
      </footer>
    </main>
  );
}
