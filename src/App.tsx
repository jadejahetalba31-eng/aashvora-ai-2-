import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Film,
  Layers,
  Clapperboard,
  Sliders,
  Mail,
} from 'lucide-react';
import { Header } from './components/Header';
import { BrandMark } from './components/BrandMark';
import { ResilientImage } from './components/ResilientImage';
import { AudioStudioSection } from './components/AudioStudioSection';
import {
  StudioDrawer,
  type StudioLaunchContext,
} from './components/StudioDrawer';
import { Modal } from './components/Modal';
import {
  BRAND_IMAGES,
  CAMERA_MOTION_PRESETS,
  CHARACTER_OPTIONS,
  FAQ_ITEMS,
  LEGAL_DOCUMENTS,
  NAV_LINKS,
  TEXT_TO_VIDEO_BLUEPRINTS,
  WORKFLOW_STEPS,
} from './data/siteData';
import {
  saveContactInquiry,
  type AudioConfig,
  type CameraMotionOption,
} from './services/aashvoraApi';

type ActiveModal = 'none' | 'contact' | 'privacy' | 'terms';

export default function App() {
  // Interactive studio drawer state
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioContext, setStudioContext] = useState<StudioLaunchContext>({
    pipeline: 'text-to-video',
  });

  // Feature showcase interactive states
  const [activeBlueprintId, setActiveBlueprintId] = useState<string>(
    TEXT_TO_VIDEO_BLUEPRINTS[0].id,
  );
  const [activeMotionId, setActiveMotionId] =
    useState<CameraMotionOption>('dolly-in');
  const [animationFocus, setAnimationFocus] = useState<'both' | '2d' | '3d'>(
    'both',
  );

  // Character creator specification state
  const [charArchetype, setCharArchetype] = useState<string>(
    CHARACTER_OPTIONS.archetypes[0],
  );
  const [charWardrobe, setCharWardrobe] = useState<string>(
    CHARACTER_OPTIONS.wardrobes[0],
  );
  const [charLighting, setCharLighting] = useState<string>(
    CHARACTER_OPTIONS.lightings[0],
  );
  const [charExpression, setCharExpression] = useState<string>(
    CHARACTER_OPTIONS.expressions[0],
  );
  const [continuityLock, setContinuityLock] = useState(true);

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Contact / Legal modal state
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('General Inquiry');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const activeBlueprint =
    TEXT_TO_VIDEO_BLUEPRINTS.find((bp) => bp.id === activeBlueprintId) ??
    TEXT_TO_VIDEO_BLUEPRINTS[0];

  const activeMotion =
    CAMERA_MOTION_PRESETS.find((preset) => preset.id === activeMotionId) ??
    CAMERA_MOTION_PRESETS[0];

  const openStudio = (context: StudioLaunchContext) => {
    setStudioContext(context);
    setStudioOpen(true);
  };

  const openStudioWithAudio = (audioConfig: AudioConfig) => {
    openStudio({
      pipeline: 'voice-music',
      prompt: `${audioConfig.voiceProfile} narration in ${audioConfig.language} at ${audioConfig.pacing.toLowerCase()} pacing, paired with ${audioConfig.musicMood}.`,
      audio: audioConfig,
    });
  };

  const openContactModal = () => {
    setContactError('');
    setContactSubmitted(false);
    setActiveModal('contact');
  };

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();

    if (!trimmedName) {
      setContactError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setContactError('Please write a brief message (at least 10 characters).');
      return;
    }

    setContactError('');
    saveContactInquiry({
      id: `inq_${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      subject: contactSubject,
      message: trimmedMessage,
      submittedAt: new Date().toISOString(),
    });
    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#070708] text-[#f5f2ea]">
      {/* 1. Logo and Navigation Bar */}
      <Header
        onGetStarted={() =>
          openStudio({
            pipeline: 'text-to-video',
          })
        }
      />

      <main>
        {/* 2. Hero Section & 3. Get Started Button */}
        <section className="relative min-h-[92vh] lg:min-h-[860px] flex items-center overflow-hidden bg-[#070708]">
          {/* Bespoke 16:9 Cinema Prism Backdrop */}
          <div className="absolute inset-0">
            <ResilientImage
              src={BRAND_IMAGES.heroCinemaPrism}
              alt="Sculptural royal gold cinema lens and optical prism on a dark obsidian soundstage"
              loading="eager"
              containerClassName="w-full h-full"
              className="object-center opacity-80"
            />
            {/* Measured contrast scrims preserving gold beam while guaranteeing AA+ text contrast */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/72 to-[#070708]/35"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/55"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-28 pb-20">
            <div className="max-w-2xl animate-hero-enter">
              <p className="text-xs sm:text-sm font-medium text-[#e9d187] tracking-[0.22em] uppercase mb-5">
                Imagine It. Create It.
              </p>

              <h1 className="font-display font-semibold text-[#f5f2ea] text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.08] tracking-[-0.015em]">
                Turn Your Imagination Into{' '}
                <span className="gold-text italic font-medium">Videos</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#cbc5b8] leading-relaxed max-w-[54ch]">
                AASHVORA AI brings screenwriting, cinema direction, 2D and 3D
                animation, character consistency, and sound design into one calm,
                API-ready creative studio.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    openStudio({
                      pipeline: 'text-to-video',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#070708] bg-gradient-to-r from-[#f1dca0] via-[#d4af37] to-[#be9528] hover:from-[#f7e7b4] hover:to-[#d4af37] transition-all duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#f5f2ea] hover:text-[#e9d187] border border-white/22 hover:border-[#d4af37]/55 transition-colors rounded-sm whitespace-nowrap shrink-0"
                >
                  Explore Capabilities
                </a>
              </div>

              <div className="mt-12 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#a8a296]">
                <span>Text-to-Video</span>
                <span aria-hidden="true" className="text-[#d4af37]/60">
                  ·
                </span>
                <span>Image-to-Video</span>
                <span aria-hidden="true" className="text-[#d4af37]/60">
                  ·
                </span>
                <span>2D &amp; 3D Animation</span>
                <span aria-hidden="true" className="text-[#d4af37]/60">
                  ·
                </span>
                <span>Characters &amp; Sound</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. AI Video Generator Introduction */}
        <section
          id="capabilities"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#070708]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                  The Studio Architecture
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5f2ea] leading-[1.12] tracking-tight">
                  One disciplined workspace for every stage of visual storytelling
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base text-[#b8b2a6] leading-relaxed">
                  Built with clarity instead of clutter, AASHVORA AI structures your
                  creative vision into clean, repeatable scene briefs. Every visual,
                  camera movement, character note, and audio mood stays aligned—ready
                  to connect directly to our upcoming rendering API without changing
                  how you work.
                </p>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
              {[
                {
                  index: '01',
                  icon: Film,
                  title: 'Cinema Direction',
                  text: 'Specify lenses, lighting ratios, aspect ratios, and atmospheric pacing in natural language.',
                },
                {
                  index: '02',
                  icon: Layers,
                  title: 'Motion Control',
                  text: 'Choreograph dolly pushes, horizon pans, and vertical tilts from a single reference plate.',
                },
                {
                  index: '03',
                  icon: Clapperboard,
                  title: 'Multi-Medium Art',
                  text: 'Move seamlessly between photoreal sequences, hand-inked 2D frames, and sculpted 3D CGI.',
                },
                {
                  index: '04',
                  icon: Sliders,
                  title: 'API-Ready Briefs',
                  text: 'Every parameter exports as a clean JSON schema prepared for future POST /v1/jobs integration.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.index}
                    className="pt-8 pb-6 md:pr-8 border-b md:border-b-0 border-white/8 lg:border-r lg:last:border-r-0 lg:px-7 lg:first:pl-0"
                  >
                    <div className="flex items-center justify-between text-[#d4af37] mb-6">
                      <span className="font-mono-code text-xs tabular-nums">
                        {item.index}
                      </span>
                      <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-medium text-[#f5f2ea]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#a8a296] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Text-to-Video Feature */}
        <section
          id="text-to-video"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#0b0b0e]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                    Text-to-Video
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f5f2ea] leading-[1.15]">
                    Write a scene. Direct the atmosphere.
                  </h2>
                  <p className="mt-5 text-base text-[#b8b2a6] leading-relaxed">
                    Structure raw ideas into camera-ready shot prompts. Switch
                    between narrative blueprints below to inspect how subject, lens
                    language, lighting, and shot duration map into an API brief.
                  </p>

                  {/* Blueprint switcher */}
                  <div className="mt-8 flex flex-wrap gap-2">
                    {TEXT_TO_VIDEO_BLUEPRINTS.map((bp) => {
                      const active = bp.id === activeBlueprintId;
                      return (
                        <button
                          key={bp.id}
                          type="button"
                          onClick={() => setActiveBlueprintId(bp.id)}
                          className={`px-4 py-2 text-xs font-semibold rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#d4af37] border-[#d4af37] text-[#070708]'
                              : 'bg-transparent border-white/14 text-[#d0cbc0] hover:border-[#d4af37]/45'
                          }`}
                        >
                          {bp.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Prompt detail readout */}
                  <div className="mt-6 p-5 bg-[#121216] border border-white/10 rounded-sm">
                    <p className="text-sm text-[#f0ece3] leading-relaxed">
                      “{activeBlueprint.prompt}”
                    </p>
                    <dl className="mt-5 pt-4 border-t border-white/8 space-y-2.5 text-xs">
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#9c9689]">Camera</dt>
                        <dd className="text-[#e9d187] font-medium">
                          {activeBlueprint.camera}
                        </dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#9c9689]">Lighting</dt>
                        <dd className="text-[#d8d3c8]">
                          {activeBlueprint.lighting}
                        </dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#9c9689]">Pacing</dt>
                        <dd className="text-[#d8d3c8]">
                          {activeBlueprint.pacing}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      openStudio({
                        pipeline: 'text-to-video',
                        prompt: activeBlueprint.prompt,
                      })
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#e9d187] hover:text-[#f3e09f] transition-colors cursor-pointer"
                  >
                    <span>Load Blueprint in Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <ResilientImage
                  src={BRAND_IMAGES.textToVideoScene}
                  alt="Minimalist obsidian and gilded stone citadel above golden hour canyon clouds"
                  containerClassName="aspect-[16/10] lg:aspect-auto lg:h-full w-full rounded-sm border border-[#d4af37]/20"
                />
                <p className="mt-3 text-xs text-[#8f897d]">
                  Art direction study · Anamorphic wide establishing frame prepared for
                  Text-to-Video API integration.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Image-to-Video Feature */}
        <section
          id="image-to-video"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#070708]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-sm border border-[#d4af37]/20 bg-[#0e0e11]">
                  <img
                    src={BRAND_IMAGES.imageToVideoFrame}
                    alt="Dark matte-black and brushed gold sailing vessel gliding over calm twilight water"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover will-change-transform ${activeMotion.className}`}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070708]/80 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute left-4 bottom-4 text-xs text-[#f5f2ea]/90">
                    Motion choreography preview · {activeMotion.label}
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#8f897d]">
                  Live camera preview demonstrates framing displacement on a still plate
                  before dispatching the motion parameter to the AASHVORA AI API.
                </p>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                    Image-to-Video
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f5f2ea] leading-[1.15]">
                    Set any still frame into measured motion
                  </h2>
                  <p className="mt-5 text-base text-[#b8b2a6] leading-relaxed">
                    Begin with concept art, product photography, or a storyboard
                    frame. Select a camera movement below to preview the exact
                    directional choreography applied to the frame.
                  </p>

                  <div className="mt-8 space-y-2.5">
                    {CAMERA_MOTION_PRESETS.map((preset) => {
                      const active = preset.id === activeMotionId;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setActiveMotionId(preset.id)}
                          className={`w-full text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#17140b] border-[#d4af37]/70'
                              : 'bg-[#0e0e11] border-white/10 hover:border-[#d4af37]/35'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#f5f2ea]">
                              {preset.label}
                            </span>
                            {active && (
                              <span className="text-xs font-medium text-[#d4af37]">
                                Selected
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#a8a296] mt-1">
                            {preset.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      openStudio({
                        pipeline: 'image-to-video',
                        cameraMotion: activeMotionId,
                      })
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#e9d187] hover:text-[#f3e09f] transition-colors cursor-pointer"
                  >
                    <span>Configure Motion in Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. 2D and 3D Animation Features */}
        <section
          id="animation"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#0b0b0e]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                  Animation Pipelines
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5f2ea] leading-[1.12]">
                  2D artistry and 3D spatial precision
                </h2>
              </div>

              {/* Functional view filter */}
              <div className="inline-flex items-center gap-1 p-1 bg-[#141418] border border-white/10 rounded-sm self-start md:self-auto">
                {[
                  { id: 'both' as const, label: 'Compare Both' },
                  { id: '2d' as const, label: '2D Focus' },
                  { id: '3d' as const, label: '3D Focus' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAnimationFocus(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                      animationFocus === tab.id
                        ? 'bg-[#d4af37] text-[#070708]'
                        : 'text-[#b8b2a6] hover:text-[#f5f2ea]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* 2D Animation Card */}
              {(animationFocus === 'both' || animationFocus === '2d') && (
                <article
                  className={`${
                    animationFocus === '2d' ? 'lg:col-span-12' : 'lg:col-span-6'
                  } flex flex-col bg-[#111114] border border-white/10 rounded-sm overflow-hidden`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0e0e11]">
                    <img
                      src={BRAND_IMAGES.animation2dConcept}
                      alt="Hand-inked 2D editorial animation frame of a cloaked traveler crossing an arched golden bridge"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover scale-[1.11] transition-transform duration-500 hover:scale-[1.15]"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#d4af37] mb-2">
                        2D Animation · Hand-Inked &amp; Stylized
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#f5f2ea]">
                        Expressive illustrated storytelling
                      </h3>
                      <p className="mt-3 text-sm text-[#b8b2a6] leading-relaxed">
                        Craft gouache, ink-wash, graphic novel, and classic cel
                        animation sequences with controlled palette harmony, line
                        weight notes, and gentle atmospheric motion cues.
                      </p>
                    </div>
                    <div className="mt-6 pt-5 border-t border-white/8 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#9c9689]">
                        Keyframes · Palette Lock · Cloth &amp; Fog Sway
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openStudio({ pipeline: 'animation-2d' })
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e9d187] hover:text-[#f3e09f] whitespace-nowrap cursor-pointer"
                      >
                        <span>Brief 2D</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* 3D Animation Card */}
              {(animationFocus === 'both' || animationFocus === '3d') && (
                <article
                  className={`${
                    animationFocus === '3d' ? 'lg:col-span-12' : 'lg:col-span-6'
                  } flex flex-col bg-[#111114] border border-white/10 rounded-sm overflow-hidden`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0e0e11]">
                    <img
                      src={BRAND_IMAGES.animation3dSculpt}
                      alt="3D CGI studio render of an obsidian and brushed royal gold mechanical astrolabe"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#d4af37] mb-2">
                        3D Animation · Material &amp; Lighting Control
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#f5f2ea]">
                        Dimensional depth and studio light
                      </h3>
                      <p className="mt-3 text-sm text-[#b8b2a6] leading-relaxed">
                        Direct ray-traced metal, stone, and glass aesthetics with
                        rotational orbital rigs, volumetric haze, and crisp macro
                        framing suitable for luxury product reveals and title sequences.
                      </p>
                    </div>
                    <div className="mt-6 pt-5 border-t border-white/8 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#9c9689]">
                        PBR Surfaces · Orbital Camera · Volumetric Rim
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openStudio({ pipeline: 'animation-3d' })
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e9d187] hover:text-[#f3e09f] whitespace-nowrap cursor-pointer"
                      >
                        <span>Brief 3D</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* 8. AI Character Creator */}
        <section
          id="characters"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#070708]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-5 flex flex-col">
                <ResilientImage
                  src={BRAND_IMAGES.characterPortrait}
                  alt="Editorial studio portrait of a poised South Asian creative director in matte-black drapery with a brushed gold clasp"
                  containerClassName="aspect-[3/4] w-full max-w-md lg:max-w-none mx-auto rounded-sm border border-[#d4af37]/25"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                  AI Character Creator
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f5f2ea] leading-[1.15]">
                  Consistent identities across every scene
                </h2>
                <p className="mt-5 text-base text-[#b8b2a6] leading-relaxed max-w-[60ch]">
                  Audiences connect with continuity. Define role archetype, wardrobe
                  palette, lighting signature, and expression tone once so every shot
                  in your project brief references the exact same visual identity.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="char-archetype"
                      className="block text-xs font-medium text-[#a8a296] mb-2"
                    >
                      Archetype
                    </label>
                    <select
                      id="char-archetype"
                      value={charArchetype}
                      onChange={(e) => setCharArchetype(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#121216] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
                    >
                      {CHARACTER_OPTIONS.archetypes.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="char-wardrobe"
                      className="block text-xs font-medium text-[#a8a296] mb-2"
                    >
                      Wardrobe Palette
                    </label>
                    <select
                      id="char-wardrobe"
                      value={charWardrobe}
                      onChange={(e) => setCharWardrobe(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#121216] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
                    >
                      {CHARACTER_OPTIONS.wardrobes.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="char-lighting"
                      className="block text-xs font-medium text-[#a8a296] mb-2"
                    >
                      Lighting Signature
                    </label>
                    <select
                      id="char-lighting"
                      value={charLighting}
                      onChange={(e) => setCharLighting(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#121216] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
                    >
                      {CHARACTER_OPTIONS.lightings.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="char-expression"
                      className="block text-xs font-medium text-[#a8a296] mb-2"
                    >
                      Expression Tone
                    </label>
                    <select
                      id="char-expression"
                      value={charExpression}
                      onChange={(e) => setCharExpression(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#121216] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
                    >
                      {CHARACTER_OPTIONS.expressions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                  <label className="inline-flex items-center gap-3 text-sm text-[#d8d3c8] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={continuityLock}
                      onChange={(e) => setContinuityLock(e.target.checked)}
                      className="w-4 h-4 accent-[#d4af37]"
                    />
                    <span>Include cross-shot continuity lock in API brief</span>
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      openStudio({
                        pipeline: 'character-creator',
                        prompt: `${charArchetype} wearing ${charWardrobe}, photographed with ${charLighting}, expression ${charExpression.toLowerCase()}.`,
                        character: {
                          archetype: charArchetype,
                          wardrobe: charWardrobe,
                          lighting: charLighting,
                          expression: charExpression,
                          continuityLock,
                        },
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#070708] bg-gradient-to-r from-[#e9d187] via-[#d4af37] to-[#c49b2c] hover:from-[#f3e09f] hover:to-[#d4af37] rounded-sm transition-all whitespace-nowrap cursor-pointer"
                  >
                    <span>Send Character to Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. AI Voiceover and Background Music */}
        <AudioStudioSection onOpenStudioWithAudio={openStudioWithAudio} />

        {/* 10. How It Works */}
        <section
          id="how-it-works"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#070708]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                How It Works
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5f2ea] leading-[1.12]">
                From first thought to API-ready production brief
              </h2>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-2 font-mono-code text-sm text-[#d4af37] tabular-nums">
                    {step.number}
                  </div>
                  <h3 className="md:col-span-4 font-display text-2xl font-medium text-[#f5f2ea]">
                    {step.title}
                  </h3>
                  <p className="md:col-span-6 text-sm sm:text-base text-[#b8b2a6] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. About AASHVORA AI */}
        <section
          id="about"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#0b0b0e]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                  About AASHVORA AI
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f5f2ea] leading-[1.15]">
                  Built on restraint, craft, and honest engineering
                </h2>
                <p className="mt-4 font-display italic text-xl text-[#e9d187]">
                  Imagine It. Create It.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base text-[#b8b2a6] leading-relaxed">
                <p>
                  AASHVORA AI was conceived as a calm, filmmaker-first environment
                  where technology recedes behind storytelling. Too many creative
                  tools bury imagination under noisy controls and inflated promises.
                  We take the opposite approach: clean direction, structured briefs,
                  and transparent readiness.
                </p>
                <p>
                  This foundational platform runs without paid third-party services
                  and never fabricates video outputs. Every interactive screen—from
                  motion choreography previews to JSON brief export—works honestly
                  today and stands prepared to connect seamlessly to the AASHVORA AI
                  rendering API as it comes online.
                </p>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() =>
                      openStudio({
                        pipeline: 'text-to-video',
                      })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#070708] bg-gradient-to-r from-[#e9d187] via-[#d4af37] to-[#c49b2c] hover:from-[#f3e09f] hover:to-[#d4af37] rounded-sm transition-all cursor-pointer"
                  >
                    <span>Open Studio Composer</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={openContactModal}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#f5f2ea] hover:text-[#e9d187] transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#d4af37]" />
                    <span>Contact the Team</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. FAQ Section */}
        <section
          id="faq"
          className="py-20 sm:py-28 border-t border-white/8 bg-[#070708]"
        >
          <div className="max-w-[920px] mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <p className="text-xs font-medium text-[#d4af37] tracking-[0.14em] uppercase mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f5f2ea]">
                Clear answers about AASHVORA AI
              </h2>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex(isOpen ? null : index)
                      }
                      className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-medium text-[#f5f2ea] group-hover:text-[#e9d187] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#d4af37] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm sm:text-base text-[#b8b2a6] leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 13. Footer with Contact, Privacy Policy, and Terms */}
      <footer className="border-t border-[#d4af37]/20 bg-[#050506]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/8">
            <div>
              <BrandMark size="md" />
              <p className="mt-3 text-sm text-[#a8a296]">
                Imagine It. Create It.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-14 gap-y-8 text-sm">
              <div>
                <h3 className="text-xs font-semibold text-[#d4af37] uppercase tracking-[0.14em] mb-4">
                  Explore
                </h3>
                <ul className="space-y-2.5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-[#b8b2a6] hover:text-[#f5f2ea] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#how-it-works"
                      className="text-[#b8b2a6] hover:text-[#f5f2ea] transition-colors"
                    >
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#about"
                      className="text-[#b8b2a6] hover:text-[#f5f2ea] transition-colors"
                    >
                      About
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#d4af37] uppercase tracking-[0.14em] mb-4">
                  Connect &amp; Legal
                </h3>
                <ul className="space-y-2.5">
                  <li>
                    <button
                      type="button"
                      onClick={openContactModal}
                      className="text-[#b8b2a6] hover:text-[#f5f2ea] transition-colors cursor-pointer"
                    >
                      Contact
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal('privacy')}
                      className="text-[#b8b2a6] hover:text-[#f5f2ea] transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal('terms')}
                      className="text-[#b8b2a6] hover:text-[#f5f2ea] transition-colors cursor-pointer"
                    >
                      Terms of Service
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8f897d]">
            <p>© {new Date().getFullYear()} AASHVORA AI. All rights reserved.</p>
            <p>Turn Your Imagination Into Videos</p>
          </div>
        </div>
      </footer>

      {/* Interactive Studio Drawer */}
      <StudioDrawer
        open={studioOpen}
        initialContext={studioContext}
        onClose={() => setStudioOpen(false)}
      />

      {/* Contact Modal */}
      <Modal
        open={activeModal === 'contact'}
        title="Contact AASHVORA AI"
        subtitle="Send an inquiry about partnerships, early API access, or feedback."
        onClose={() => setActiveModal('none')}
      >
        {contactSubmitted ? (
          <div className="py-6 space-y-4">
            <h3 className="font-display text-xl text-[#e9d187]">
              Inquiry recorded locally
            </h3>
            <p className="text-sm text-[#c8c2b5] leading-relaxed">
              Thank you for reaching out to AASHVORA AI. Because no external email
              backend is connected yet, your message has been stored safely inside
              your browser rather than sent to a third-party server.
            </p>
            <button
              type="button"
              onClick={() => setActiveModal('none')}
              className="mt-2 px-5 py-2.5 text-sm font-semibold text-[#070708] bg-[#d4af37] hover:bg-[#e9d187] rounded-sm cursor-pointer"
            >
              Return to Site
            </button>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#a8a296] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#141418] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#a8a296] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#141418] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-[#a8a296] mb-1.5"
              >
                Topic
              </label>
              <select
                id="contact-subject"
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                className="w-full h-11 px-3.5 text-sm text-[#f5f2ea] bg-[#141418] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="API Integration">Future API Integration</option>
                <option value="Creative Partnership">Creative Partnership</option>
                <option value="Press & Brand">Press &amp; Brand</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#a8a296] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full p-3.5 text-sm text-[#f5f2ea] bg-[#141418] border border-white/12 rounded-sm focus:border-[#d4af37] focus:outline-none leading-relaxed resize-y"
                placeholder="Tell us what you are planning to create with AASHVORA AI..."
              />
            </div>

            {contactError && (
              <p className="text-xs text-[#f0b47c]" role="alert">
                {contactError}
              </p>
            )}

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveModal('none')}
                className="px-4 py-2.5 text-sm font-medium text-[#d0cbc0] border border-white/15 hover:border-white/30 rounded-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-[#070708] bg-[#d4af37] hover:bg-[#e9d187] rounded-sm transition-colors cursor-pointer"
              >
                Save Inquiry
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Privacy Policy Modal */}
      <Modal
        open={activeModal === 'privacy'}
        title={LEGAL_DOCUMENTS.privacy.title}
        subtitle={LEGAL_DOCUMENTS.privacy.updated}
        onClose={() => setActiveModal('none')}
      >
        <div className="space-y-6">
          {LEGAL_DOCUMENTS.privacy.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-lg font-medium text-[#e9d187]">
                {section.heading}
              </h3>
              <p className="mt-2 text-sm text-[#c8c2b5] leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Terms Modal */}
      <Modal
        open={activeModal === 'terms'}
        title={LEGAL_DOCUMENTS.terms.title}
        subtitle={LEGAL_DOCUMENTS.terms.updated}
        onClose={() => setActiveModal('none')}
      >
        <div className="space-y-6">
          {LEGAL_DOCUMENTS.terms.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-lg font-medium text-[#e9d187]">
                {section.heading}
              </h3>
              <p className="mt-2 text-sm text-[#c8c2b5] leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
