/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MusicPlayerCard } from './components/MusicPlayerCard';
import { Scene1Entrance } from './components/Scene1Entrance';
import { Scene2DarkRoom } from './components/Scene2DarkRoom';
import { Scene3Welcome } from './components/Scene3Welcome';
import { Scene4Balloons } from './components/Scene4Balloons';
import { Scene5Cake } from './components/Scene5Cake';
import { Scene6GiftLetter } from './components/Scene6GiftLetter';
import { Scene7Lantern } from './components/Scene7Lantern';
import { Scene8Finale } from './components/Scene8Finale';
import { TopBar } from './components/TopBar';
import { AmbientPianoPlayer, sfxEngine } from './utils/soundEngine';
import {
  advanceToScene,
  clampVolume,
  createInitialStoryState,
  parseAutostartScene,
  popBalloonAtIndex,
  type Language,
  type SceneNumber,
  type StoryProgressState,
} from './utils/storyState';

// ============================================================================
// EASY CUSTOMIZATION CONFIG
// Replace any image path below with your own photo URLs, or paste an MP3 link
// into `customMusicUrl` (leave "" to use the built-in ambient piano melody).
// ============================================================================
export const SITE_CONFIG = {
  demoPhotos: [
    '/src/assets/images/wish_photo_morning_tea_1796080079231.jpg',
    '/src/assets/images/wish_photo_flowers_bouquet_1796080079018.jpg',
    '/src/assets/images/wish_photo_fairy_lights_1796080079116.jpg',
    '/src/assets/images/wish_photo_cake_celebration_1796080079645.jpg',
    '/src/assets/images/wish_photo_sky_lantern_1796080080164.jpg',
  ],
  customMusicUrl: '',
} as const;

export default function App() {
  const [story, setStory] = useState<StoryProgressState>(() => {
    const autostartScene =
      typeof window !== 'undefined' ? parseAutostartScene(window.location.search) : undefined;
    return createInitialStoryState({ autostartScene, language: 'bn' });
  });

  const [musicOpen, setMusicOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.45);

  const pianoRef = useRef<AmbientPianoPlayer | null>(null);
  const customAudioRef = useRef<HTMLAudioElement | null>(null);

  // Sync <html lang="..."> with active language
  useEffect(() => {
    document.documentElement.lang = story.language;
  }, [story.language]);

  // Keep SFX engine mute state synced
  useEffect(() => {
    sfxEngine.setMuted(story.sfxMuted);
  }, [story.sfxMuted]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      pianoRef.current?.stop();
      if (customAudioRef.current) {
        customAudioRef.current.pause();
        customAudioRef.current = null;
      }
    };
  }, []);

  const syncMusicPlayback = (shouldPlay: boolean, volumeLevel: number) => {
    const hasCustomUrl = SITE_CONFIG.customMusicUrl.trim().length > 0;
    if (hasCustomUrl) {
      pianoRef.current?.stop();
      if (!customAudioRef.current) {
        const audio = new Audio(SITE_CONFIG.customMusicUrl);
        audio.loop = true;
        customAudioRef.current = audio;
      }
      customAudioRef.current.volume = volumeLevel;
      if (shouldPlay) {
        void customAudioRef.current.play().catch(() => {});
      } else {
        customAudioRef.current.pause();
      }
    } else {
      if (!pianoRef.current) {
        pianoRef.current = new AmbientPianoPlayer();
      }
      pianoRef.current.setVolume(volumeLevel);
      if (shouldPlay) {
        pianoRef.current.start();
      } else {
        pianoRef.current.stop();
      }
    }
  };

  const handleToggleMusicPlay = () => {
    const nextPlaying = !musicPlaying;
    setMusicPlaying(nextPlaying);
    syncMusicPlayback(nextPlaying, musicVolume);
  };

  const handleVolumeChange = (nextVol: number) => {
    const clamped = clampVolume(nextVol);
    setMusicVolume(clamped);
    if (musicPlaying) {
      syncMusicPlayback(true, clamped);
    } else {
      pianoRef.current?.setVolume(clamped);
      if (customAudioRef.current) {
        customAudioRef.current.volume = clamped;
      }
    }
  };

  const handleToggleSfx = () => {
    setStory((prev) => ({ ...prev, sfxMuted: !prev.sfxMuted }));
  };

  const handleSelectLanguage = (language: Language) => {
    setStory((prev) => ({ ...prev, language }));
  };

  const handleGoToScene = (scene: SceneNumber) => {
    setStory((prev) => advanceToScene(prev, scene));
  };

  const handlePopBalloon = (index: number) => {
    sfxEngine.playBalloonPop();
    setStory((prev) => ({
      ...prev,
      poppedBalloons: popBalloonAtIndex(prev.poppedBalloons, index),
    }));
  };

  const handleBlowCandles = () => {
    sfxEngine.playWindBlow();
    setStory((prev) => ({ ...prev, candlesBlown: true }));
  };

  const handleOpenGift = () => {
    sfxEngine.playPaperRustle();
    setStory((prev) => ({ ...prev, giftOpened: true }));
  };

  const handleReleaseLantern = () => {
    sfxEngine.playLanternWhoosh();
    setStory((prev) => ({ ...prev, lanternReleased: true }));
  };

  const handleReplay = () => {
    setStory((prev) => ({
      ...createInitialStoryState({ language: prev.language }),
      sfxMuted: prev.sfxMuted,
    }));
  };

  return (
    <div
      data-scene={story.currentScene}
      data-lang={story.language}
      className="min-h-screen w-full bg-[#12100E] text-[#FAF6F0] relative overflow-x-hidden"
    >
      <TopBar
        currentScene={story.currentScene}
        maxReachedScene={story.maxReachedScene}
        language={story.language}
        sfxMuted={story.sfxMuted}
        musicPlaying={musicPlaying}
        musicOpen={musicOpen}
        onToggleSfx={handleToggleSfx}
        onSelectLanguage={handleSelectLanguage}
        onToggleMusicPanel={() => setMusicOpen((open) => !open)}
        onSelectScene={handleGoToScene}
      />

      <MusicPlayerCard
        isOpen={musicOpen}
        isPlaying={musicPlaying}
        volume={musicVolume}
        hasCustomUrl={SITE_CONFIG.customMusicUrl.trim().length > 0}
        language={story.language}
        onTogglePlay={handleToggleMusicPlay}
        onChangeVolume={handleVolumeChange}
        onClose={() => setMusicOpen(false)}
      />

      <main className="w-full min-h-screen">
        <AnimatePresence mode="wait">
          {story.currentScene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene1Entrance
                language={story.language}
                onDoorbell={() => sfxEngine.playDoorbell()}
                onKnock={() => sfxEngine.playWoodKnock()}
                onEnterComplete={() =>
                  setStory((prev) => ({
                    ...advanceToScene(prev, 2),
                    doorOpened: true,
                  }))
                }
              />
            </motion.div>
          )}

          {story.currentScene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene2DarkRoom
                language={story.language}
                onSwitchClick={() => sfxEngine.playSwitchClick()}
                onLightsReady={() =>
                  setStory((prev) => ({
                    ...advanceToScene(prev, 3),
                    lightsOn: true,
                  }))
                }
              />
            </motion.div>
          )}

          {story.currentScene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene3Welcome
                language={story.language}
                onContinue={() => handleGoToScene(4)}
              />
            </motion.div>
          )}

          {story.currentScene === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene4Balloons
                language={story.language}
                demoPhotos={SITE_CONFIG.demoPhotos}
                poppedBalloons={story.poppedBalloons}
                onPopBalloon={handlePopBalloon}
                onContinue={() => handleGoToScene(5)}
              />
            </motion.div>
          )}

          {story.currentScene === 5 && (
            <motion.div
              key="scene-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene5Cake
                language={story.language}
                candlesBlown={story.candlesBlown}
                onBlowCandles={handleBlowCandles}
                onContinue={() => handleGoToScene(6)}
              />
            </motion.div>
          )}

          {story.currentScene === 6 && (
            <motion.div
              key="scene-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene6GiftLetter
                language={story.language}
                giftOpened={story.giftOpened}
                onOpenGift={handleOpenGift}
                onContinue={() => handleGoToScene(7)}
              />
            </motion.div>
          )}

          {story.currentScene === 7 && (
            <motion.div
              key="scene-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene7Lantern
                language={story.language}
                lanternReleased={story.lanternReleased}
                onReleaseLantern={handleReleaseLantern}
                onContinue={() => handleGoToScene(8)}
              />
            </motion.div>
          )}

          {story.currentScene === 8 && (
            <motion.div
              key="scene-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Scene8Finale
                language={story.language}
                demoPhotos={SITE_CONFIG.demoPhotos}
                onRevisitBalloons={() => handleGoToScene(4)}
                onReplay={handleReplay}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
