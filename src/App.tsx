import { Component, type ReactNode } from "react";
import { HashRouter, Route, Routes, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import { StoryIndex, Chapter } from "@/pages/Story";
import { Characters, CharacterPage, Compare } from "@/pages/Characters";
import MapPage from "@/pages/MapPage";
import { Places, PlacePage } from "@/pages/Places";
import Dynasties from "@/pages/Dynasties";
import War from "@/pages/War";
import Armory from "@/pages/Armory";
import { LifeIndex, LifeRoom } from "@/pages/Life";
import Play from "@/pages/Play";
import { Codex, Credits, About } from "@/pages/Misc";
import { useStore } from "@/lib/store";

class Boundary extends Component<{ children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() {
    if (this.state.err) return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-3xl text-gold">The thread has snapped</h1>
        <p className="serif text-xl text-muted">Something went wrong on this page.</p>
        <a href="#/" onClick={() => location.reload()} className="rounded-full bg-gold px-5 py-2 font-semibold text-[#101028]">Return home</a>
      </div>
    );
    return this.props.children;
  }
}

export default function App() {
  const reduce = useStore((s) => s.reduceMotion);
  return (
    <Boundary>
      <MotionConfig reducedMotion={reduce ? "always" : "user"}>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/story" element={<StoryIndex />} />
              <Route path="/story/:id" element={<Chapter />} />
              <Route path="/characters" element={<Characters />} />
              <Route path="/characters/:id" element={<CharacterPage />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/places" element={<Places />} />
              <Route path="/places/:id" element={<PlacePage />} />
              <Route path="/dynasties" element={<Dynasties />} />
              <Route path="/war" element={<War />} />
              <Route path="/armory" element={<Armory />} />
              <Route path="/life" element={<LifeIndex />} />
              <Route path="/life/:room" element={<LifeRoom />} />
              <Route path="/play" element={<Play />} />
              <Route path="/codex" element={<Codex />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </MotionConfig>
    </Boundary>
  );
}
