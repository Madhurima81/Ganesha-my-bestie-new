// CleanProfileSelector.jsx - With scroll skin + Mooshika ride transition
import React, { useState, useEffect, useRef } from 'react';
import GameStateManager from '../../services/GameStateManager';
import PrimaryBtn from '../shared/PrimaryBtn';
import ScreenHeader from '../shared/ScreenHeader';
import MooshikaRideTransition from './MooshikaRideTransition';
import pwaInstallManager, { getInstallGuide } from '../../services/PwaInstallManager';
import ParentGate from '../onboarding/ParentGate';
import OfflinePrepareStep from '../onboarding/OfflinePrepareStep';
import AudioToggle from '../ui/AudioToggle/AudioToggle';
import useAudioPreference from '../../hooks/useAudioPreference';
import { playUiTap } from '../../services/AudioService';
import './CleanProfileSelector.css';

const CleanProfileSelector = ({
  onProfileSelect,
  onBackToMap,
  // Opened from Parent Dashboard > Settings > Child profile: a way back to Settings (shown instead of "Map")
  onBackToParent,
  profiles: initialProfiles,
  forceCreate = false,
  // Installed-PWA relaunch: the parent already captured name + age in the
  // browser and installed mid-setup. App.jsx mounts this straight into the
  // child-facing "Pick your friend" screen; name/age come from localStorage.
  bootStage = null,
}) => {
  const ONB_NAME_KEY = 'gmb_onboarding_name';
  const ONB_AGE_KEY = 'gmb_onboarding_age';
  const bootPickCharacter = bootStage === 'pick-character';
  const resumedName = bootPickCharacter ? (localStorage.getItem(ONB_NAME_KEY) || '') : '';
  const resumedAge = bootPickCharacter ? Number(localStorage.getItem(ONB_AGE_KEY)) || 7 : 7;

  const [profiles, setProfiles] = useState(initialProfiles || {});
  const [showCreateProfile, setShowCreateProfile] = useState(forceCreate && !bootStage);
  const [newProfileName, setNewProfileName] = useState(resumedName);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [avatarTapPulseId, setAvatarTapPulseId] = useState(null);
  const [charPage, setCharPage] = useState(0);
  const [selectedAge, setSelectedAge] = useState(resumedAge);
  const [currentStep, setCurrentStep] = useState(1);
  const [isCreatingProfile, setIsCreatingProfile] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [createError, setCreateError] = useState('');

  // Post-Age flow:
  //   null → 'allset' (one scene, two phases) → 'pick-character' → 'ride'
  const [transitionStage, setTransitionStage] = useState(bootPickCharacter ? 'pick-character' : null);
  const [pendingProfile, setPendingProfile] = useState(null);
  // 'allset' scene sub-state: 'install' (Add to Home Screen) | 'handoff' (hand to child)
  const [allSetPhase, setAllSetPhase] = useState('install');
  const [showInstallSteps, setShowInstallSteps] = useState(false);
  // Gate re-triggered for "add another profile" from the selector grid — the
  // first-run path already passed the parent gate upstream (App.jsx), so this only
  // fires for later add-profile entries, not the initial forceCreate flow.
  const [showAddGate, setShowAddGate] = useState(false);
  const { isAudioOn, toggleAudio } = useAudioPreference();

  const voiceTimersRef = useRef([]);
  const avatarAudioCtxRef = useRef(null);

  // 20 explorer friends — art lives at /images/new-explorer-<id>.webp (+ .png fallback).
  const animalAvatars = [
    { id: 'monkey', name: 'Monkey' },
    { id: 'elephant', name: 'Elephant' },
    { id: 'peacock', name: 'Peacock' },
    { id: 'tiger', name: 'Tiger' },
    { id: 'lion', name: 'Lion' },
    { id: 'rabbit', name: 'Rabbit' },
    { id: 'squirrel', name: 'Squirrel' },
    { id: 'mouse', name: 'Mouse' },
    { id: 'owl', name: 'Owl' },
    { id: 'deer', name: 'Deer' },
    { id: 'horse', name: 'Horse' },
    { id: 'camel', name: 'Camel' },
    { id: 'buffalo', name: 'Buffalo' },
    { id: 'cobra', name: 'Cobra' },
    { id: 'turtle', name: 'Turtle' },
    { id: 'fish', name: 'Fish' },
    { id: 'swan', name: 'Swan' },
    { id: 'crane', name: 'Crane' },
    { id: 'crow', name: 'Crow' },
    { id: 'fox', name: 'Fox' },
  ];

  const CHARS_PER_PAGE = 8;
  const charPageCount = Math.ceil(animalAvatars.length / CHARS_PER_PAGE);

  useEffect(() => {
    if (initialProfiles) {
      setProfiles(initialProfiles);
      return;
    }
    loadProfiles();
  }, [initialProfiles]);

  useEffect(() => {
    if (showCreateProfile) {
      setCurrentStep(1);
      setCreateError('');
    }
  }, [showCreateProfile]);

  // No voice-over on the parent-facing name / age steps (or any parent
  // onboarding screen) — VO is for the child screens only.

  useEffect(() => {
    return () => {
      voiceTimersRef.current.forEach(clearTimeout);
      if (avatarAudioCtxRef.current?.close) {
        avatarAudioCtxRef.current.close().catch(() => {});
        avatarAudioCtxRef.current = null;
      }
      window.speechSynthesis?.cancel();
    };
  }, []);

  const resetCreateFlow = () => {
    setShowCreateProfile(false);
    setCurrentStep(1);
    setNewProfileName('');
    setSelectedAvatar(null);
    setSelectedAge(7);
    setIsCreatingProfile(false);
    setCreateError('');
    window.speechSynthesis?.cancel();
  };

  const goBackInCreateFlow = () => {
    setCreateError('');
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      return;
    }
    resetCreateFlow();
  };

  const handleAvatarSelect = (avatarId) => {
    setSelectedAvatar(avatarId);
    setCreateError('');
    setAvatarTapPulseId(avatarId);
    const pulseTimer = setTimeout(() => setAvatarTapPulseId(null), 140);
    voiceTimersRef.current.push(pulseTimer);

    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        const ctx = avatarAudioCtxRef.current || new Ctx();
        avatarAudioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          ctx.resume?.().catch(() => {});
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.07);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      }
    } catch (e) {
      // non-blocking
    }
  };

  const loadProfiles = () => {
    try {
      const gameProfiles = GameStateManager.getProfiles();
      setProfiles(gameProfiles?.profiles || {});
    } catch (error) {
      console.error('Error loading profiles:', error);
      setProfiles({});
    }
  };

  const getAnimalId = (avatar) => {
    if (!avatar) return 'monkey';
    if (typeof avatar === 'string') return avatar;
    return avatar.id || 'monkey';
  };

  // Fires once the child has picked their friend on the kid-facing avatar step —
  // this is where the profile actually gets created, then straight to the ride.
  const handleCreateProfile = () => {
    if (!newProfileName.trim() || !selectedAvatar || isCreatingProfile) return;
    setIsCreatingProfile(true);
    setCreateError('');

    try {
      const selectedAnimal = animalAvatars.find((animal) => animal.id === selectedAvatar);
      const newProfile = GameStateManager.createProfile(
        newProfileName.trim(),
        selectedAnimal?.id || 'monkey',
        '#000000',
        null // age is not collected (data policy 2026-12-01: no live content uses it)
      );

      if (newProfile && newProfile.id) {
        // Cancel any in-flight VO so it doesn't bleed into the ride
        window.speechSynthesis?.cancel();

        // Onboarding is complete now — clear the resume crumbs so a later PWA
        // relaunch doesn't drop back into "pick your friend".
        try {
          localStorage.removeItem(ONB_NAME_KEY);
          localStorage.removeItem(ONB_AGE_KEY);
          localStorage.setItem('gmb_handoff_done', '1');
        } catch { /* ignore */ }

        setNewProfileName('');
        setSelectedAvatar(null);
        setSelectedAge(7);

        // Straight to the Mooshika ride — the child just picked their friend.
        setPendingProfile(newProfile);
        setShowCreateProfile(false);
        setTransitionStage('ride');
      } else {
        setCreateError('That profile could not be created. A grown-up can delete one in the Parent area (Settings, then Explorers).');
        setIsCreatingProfile(false);
      }
    } catch (error) {
      console.error('Error creating profile:', error);
      setCreateError('Something went wrong while creating your profile.');
      setIsCreatingProfile(false);
    }
  };

  // Shared shell for the post-Age handoff scenes — same scroll-card / scenic
  // background as the create flow. (No Ganesha figure here — Ganesha's own
  // "hello" moment is the kids-facing Meet Ganesha screen after Pick Your
  // Friend.)
  const renderHandoffCard = (inner, screenClass = '') => (
    <div className={`clean-profile-overlay ${screenClass}`.trim()}>
      <div className="clean-forest-background">
        <div className="profile-bg-overlay" />
        <div className="profile-vignette" />
      </div>
      <div className="clean-profile-container" data-gmb-lively="">
        <div className="clean-modal-overlay scroll-overlay">
          <div className="scroll-card">
            <div className="scroll-card-inner">
              <span className="create-card-lotus" aria-hidden="true" />
              {inner}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const goToHandoff = () => {
    setShowInstallSteps(false);
    setAllSetPhase('handoff');
  };
  // After the install step (or straight away when there is nothing to install): the "Getting Ganesha ready" download,
  // then the hand-off. The step moves on by itself when there is nothing to download.
  const goToPrepare = () => {
    setShowInstallSteps(false);
    setAllSetPhase('prepare');
  };

  // ONE "All set" scene, two states (content transition — no new page):
  //   'install'  — final setup step: add GMB to the Home Screen
  //   'handoff'  — pass the device to the child
  // Skips straight to 'handoff' when there's nothing to install.
  if (transitionStage === 'allset') {
    const guide = getInstallGuide();
    // A parent who already chose "Continue here instead" (iPhone/iPad "Add to Home Screen first") is not asked again.
    let installDeclined = false;
    try { installDeclined = sessionStorage.getItem('gmb_install_declined') === '1'; } catch { /* ignore */ }
    const wantInstall = allSetPhase === 'install' && !installDeclined && pwaInstallManager.shouldShowAnyNudge();

    if (wantInstall && showInstallSteps) {
      return renderHandoffCard(
        <>
          <h2 className="create-step-heading">{guide.title}</h2>
          <ul className="install-steps">
            {guide.steps.map((step, i) => (
              <li className="install-step" key={i}>
                <span className="install-step-icon" aria-hidden="true">{step.icon}</span>
                <span className="install-step-text">{step.text}</span>
              </li>
            ))}
          </ul>
          <PrimaryBtn label="Done" onClick={goToPrepare} size="md" fullWidth className="final-cta-btn" />
          <button type="button" className="back-btn" onClick={() => setShowInstallSteps(false)}>
            ← Back
          </button>
        </>,
        'allset-screen'
      );
    }

    if (wantInstall) {
      return renderHandoffCard(
        <>
          <img className="cps-step-icon cps-step-icon--install" src="/images/onboarding/icon-install.webp" alt="" aria-hidden="true" />
          <h2 className="create-step-heading">Almost there!</h2>
          <p className="handoff-body">
            Add GMB to your Home Screen so it&rsquo;s easy to come back.
          </p>
          <p className="handoff-body" style={{ fontSize: '0.85em', opacity: 0.8 }}>
            Not now? You can add it later in the Parent Dashboard: Settings &rarr; Install GMB.
          </p>
          <PrimaryBtn
            label="Show me how"
            onClick={async () => {
              if (guide.canNativePrompt) {
                await pwaInstallManager.promptInstall();
                goToPrepare();
              } else {
                setShowInstallSteps(true);
              }
            }}
            size="md"
            fullWidth
            className="final-cta-btn"
          />
          <button
            type="button"
            className="back-btn"
            onClick={() => {
              pwaInstallManager.recordDismissal();
              // "Maybe later" ends the extra asks: no second "Getting Ganesha ready" screen with its own Skip.
              // The quiet background download (OfflineReadyManager) still runs on the calm screens after setup.
              goToHandoff();
            }}
          >
            Maybe later
          </button>
        </>,
        'allset-screen'
      );
    }

    // Nothing to install (or install step finished): the visible download step, unless already at the hand-off.
    // Not shown to a parent who declined the install (see above) — the background download covers them.
    if (allSetPhase !== 'handoff' && !installDeclined) {
      return renderHandoffCard(
        <OfflinePrepareStep onFinish={goToHandoff} />,
        'allset-screen'
      );
    }

    // handoff state
    return renderHandoffCard(
      <>
        <h2 className="create-step-heading">All set!</h2>
        <p className="create-step-subheading">Now it&rsquo;s your child&rsquo;s turn.</p>
        <p className="handoff-body">Hand them the device and let the adventure begin.</p>
        <PrimaryBtn
          label="Start Adventure  →"
          onClick={() => setTransitionStage('pick-character')}
          size="md"
          fullWidth
          className="final-cta-btn"
        />
      </>,
      'allset-screen'
    );
  }

  // PICK YOUR FRIEND — child-facing. First real choice that belongs to the
  // child. The profile is created here (name + age were captured earlier),
  // then straight into the Mooshika ride.
  if (transitionStage === 'pick-character') {
    const pageStart = charPage * CHARS_PER_PAGE;
    const pageItems = animalAvatars.slice(pageStart, pageStart + CHARS_PER_PAGE);
    const fillerCount = CHARS_PER_PAGE - pageItems.length;
    const selectedFriend = animalAvatars.find((animal) => animal.id === selectedAvatar);

    return renderHandoffCard(
      <>
        <h2 className="create-step-heading">Who will join your adventure?</h2>

        <div className="pick-friend-phone-layout">
          {/* LEFT — avatar browser */}
          <div className="pick-friend-browser">
            <div className="friend-carousel">
              <button
                type="button"
                className="friend-carousel-arrow"
                onClick={() => { playUiTap(0.2); setCharPage((p) => Math.max(0, p - 1)); }}
                disabled={charPage === 0}
                aria-label="Previous friends"
              >
                ‹
              </button>

              <div className="friend-grid">
                {pageItems.map((animal) => (
                  <button
                    type="button"
                    key={animal.id}
                    className={`friend-card ${selectedAvatar === animal.id ? 'active' : ''} ${avatarTapPulseId === animal.id ? 'pop' : ''}`}
                    onClick={() => handleAvatarSelect(animal.id)}
                    aria-label={animal.name}
                    aria-pressed={selectedAvatar === animal.id}
                  >
                    <img
                      src={`/images/new-explorer-${animal.id}.webp`}
                      alt=""
                      aria-hidden="true"
                      onError={(e) => {
                        if (!e.currentTarget.dataset.fallback) {
                          e.currentTarget.dataset.fallback = '1';
                          e.currentTarget.src = `/images/new-explorer-${animal.id}.png`;
                        }
                      }}
                    />
                  </button>
                ))}
                {Array.from({ length: fillerCount }).map((_, i) => (
                  <div key={`filler-${i}`} className="friend-card filler" aria-hidden="true" />
                ))}
              </div>

              <button
                type="button"
                className="friend-carousel-arrow"
                onClick={() => { playUiTap(0.2); setCharPage((p) => Math.min(charPageCount - 1, p + 1)); }}
                disabled={charPage >= charPageCount - 1}
                aria-label="More friends"
              >
                ›
              </button>
            </div>

            <div className="friend-pagedots" aria-hidden="true">
              {Array.from({ length: charPageCount }).map((_, i) => (
                <span
                  key={`dot-${i}`}
                  className={`friend-pagedot ${i === charPage ? 'active' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT — chosen friend + confirm */}
          <div className="pick-friend-confirm">
            <div
              className={`selected-friend-preview ${selectedFriend ? 'has-selection' : ''}`}
              aria-hidden="true"
            >
              {selectedFriend && (
                <img
                  src={`/images/new-explorer-${selectedFriend.id}.webp`}
                  alt=""
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = '1';
                      e.currentTarget.src = `/images/new-explorer-${selectedFriend.id}.png`;
                    }
                  }}
                />
              )}
            </div>

            <PrimaryBtn
              label="Let's go"
              onClick={handleCreateProfile}
              disabled={!selectedAvatar || isCreatingProfile}
              size="md"
              fullWidth
              className="final-cta-btn gmb-compact-cta"
            />
          </div>
        </div>

        {createError ? <p className="create-error-text">{createError}</p> : null}
      </>,
      'pick-friend-screen'
    );
  }

  // RIDE TRANSITION â€” handoff to the child, no changes.
  if (transitionStage === 'ride' && pendingProfile) {
    return (
      <MooshikaRideTransition
        avatarId={getAnimalId(pendingProfile.avatar)}
        profileName={pendingProfile.name}
        onComplete={() => {
          const id = pendingProfile.id;
          setTransitionStage(null);
          setPendingProfile(null);
          setIsCreatingProfile(false);
          onProfileSelect(id, { isNew: true });
        }}
      />
    );
  }

  // Name done → straight to "All set" (the age step was removed 2026-12-01:
  // no live content uses age, so it is not collected). The name is stashed so
  // an installed-PWA relaunch can resume at "pick your friend".
  function finishNameStep() {
    setCreateError('');
    try {
      localStorage.setItem(ONB_NAME_KEY, newProfileName.trim());
      localStorage.removeItem(ONB_AGE_KEY);
    } catch { /* ignore */ }
    setShowCreateProfile(false);
    setAllSetPhase('install');
    setShowInstallSteps(false);
    setTransitionStage('allset');
  }

  if (showAddGate) {
    return (
      <ParentGate
        onComplete={() => {
          setShowAddGate(false);
          setShowCreateProfile(true);
        }}
        onBackToWelcome={() => setShowAddGate(false)}
      />
    );
  }

  const profileArray = Object.values(profiles);
  const emptySlots = Math.max(0, 4 - profileArray.length);

  return (
    <div className={`clean-profile-overlay${showCreateProfile ? ' create-flow-screen' : ''}`}>
      <div className="clean-forest-background">
        <div className="profile-bg-overlay" />
        <div className="profile-vignette" />
        <div className="profile-dust" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="clean-profile-container" data-gmb-lively="">
        {showCreateProfile && (
          <div className="clean-modal-overlay scroll-overlay">
            {/* [welcome mute removed 2026-10-09] mute lives on Home map + Parent Dashboard; uncomment to restore.
            <AudioToggle
              isAudioOn={isAudioOn}
              onToggle={toggleAudio}
              position="top-right"
            />
            */}
            {/* SCROLL SKIN â€” bg image lives behind, scroll PNG frames the card */}
            <div className="scroll-card">
              <div className="scroll-card-inner">
                <span className="create-card-lotus" aria-hidden="true" />
                <div className="create-step-content">
                  {currentStep === 1 && (
                    <>
                      <h2 className="create-step-heading">What should we call your adventurer?</h2>
                      <p className="create-step-subheading">Choose a name or nickname for their adventure.</p>
                      <div className="name-input-wrap">
                        <img className="name-input-icon" src="/images/onboarding/icon-name.webp" alt="" aria-hidden="true" />
                        <input
                          type="text"
                          value={newProfileName}
                          onChange={(e) => setNewProfileName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && newProfileName.trim().length >= 2 && !isCreatingProfile) {
                              finishNameStep();
                            }
                          }}
                          placeholder="Enter a name or nickname"
                          maxLength={12}
                          className="name-input"
                          autoFocus
                        />
                      </div>
                    </>
                  )}

                  {currentStep === 2 && (
                    <>
                      <h2 className="create-step-heading">How old is {newProfileName.trim() || 'your child'}?</h2>
                      <p className="create-step-subheading">We&rsquo;ll tailor the games and stories to their age.</p>
                      <div className="age-stepper">
                        <button
                          className="age-stepper-btn"
                          onClick={() => setSelectedAge(Math.max(5, (selectedAge || 7) - 1))}
                          type="button"
                          aria-label="Decrease age"
                        >
                          -
                        </button>
                        <div className="age-stepper-value" key={selectedAge}>
                          {selectedAge || 7}
                        </div>
                        <button
                          className="age-stepper-btn"
                          onClick={() => setSelectedAge(Math.min(12, (selectedAge || 7) + 1))}
                          type="button"
                          aria-label="Increase age"
                        >
                          +
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {createError ? <p className="create-error-text">{createError}</p> : null}

                <PrimaryBtn
                  label={currentStep < 2 ? '→' : 'Next'}
                  onClick={finishNameStep}
                  disabled={(currentStep === 1 && newProfileName.trim().length < 2) || isCreatingProfile}
                  size="md"
                  fullWidth={currentStep === 2}
                  className={currentStep < 2 ? 'arrow-btn' : 'final-cta-btn'}
                />

                {(currentStep > 1 || !forceCreate) && (
                  <button type="button" className="back-btn" onClick={goBackInCreateFlow}>
                    {currentStep > 1 ? '← Back' : '← Cancel'}
                  </button>
                )}

              </div>
            </div>
          </div>
        )}

        {!showCreateProfile && (
          <>
            {onBackToParent ? (
              <button
                type="button"
                className="profile-map-back-btn"
                onClick={() => {
                  playUiTap(0.22);
                  onBackToParent();
                }}
                aria-label="Back to parent settings"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Settings</span>
              </button>
            ) : onBackToMap && (
              <button
                type="button"
                className="profile-map-back-btn"
                onClick={() => {
                  playUiTap(0.22);
                  onBackToMap();
                }}
                aria-label="Back to main map"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Map</span>
              </button>
            )}

            <div className="clean-profile-header">
              <ScreenHeader title="Who's playing today?" glowColor="purple" />
              <button className="clean-info-btn" onClick={() => setShowInfo(true)}>
                ?
              </button>
            </div>

            {/* [voice mute removed 2026-11-04] uncomment to restore.
            <AudioToggle
              isAudioOn={isAudioOn}
              onToggle={toggleAudio}
              position="top-right"
            />
            */}

            <div className="clean-profiles-grid">
              {profileArray.map((profile) => {
                const animalId = getAnimalId(profile.avatar);
                return (
                  <div
                    key={profile.id}
                    className="clean-profile-card"
                    data-gmb-press=""
                    onClick={() => {
                      playUiTap(0.24);
                      onProfileSelect(profile.id);
                    }}
                  >
                    <div className="clean-animal-avatar-container">
                      <img src={`/images/new-explorer-${animalId}.webp`} alt="Profile" className="clean-animal-avatar-image" />
                    </div>
                    <div className="clean-profile-name">{profile.name}</div>
                  </div>
                );
              })}

              {[...Array(emptySlots)].map((_, index) => (
                <div
                  key={`empty-${index}`}
                  className="clean-profile-card empty"
                  data-gmb-press=""
                  onClick={() => {
                    playUiTap(0.24);
                    setCreateError('');
                    // Re-adding a profile from here is a fresh "add profile" entry
                    // point — re-trigger the parent gate rather than skip straight in.
                    setShowAddGate(true);
                  }}
                >
                  <div className="clean-add-icon">+</div>
                  <div className="clean-add-text">Add Friend</div>
                </div>
              ))}
            </div>
            {emptySlots === 0 && (
              <p className="clean-profile-limit-note" style={{
                fontFamily: 'Nunito, sans-serif', textAlign: 'center',
                color: '#5D2E0F', opacity: 0.8, margin: '0.8rem 0 0',
              }}>
                A family can have up to 4 explorers. To add a new one, a grown-up can delete one in the Parent Dashboard.
              </p>
            )}
          </>
        )}

        {showInfo && (
          <div className="clean-modal-overlay" onClick={() => setShowInfo(false)}>
            <div className="clean-create-card" onClick={(e) => e.stopPropagation()}>
              <ScreenHeader title="Help & Guide" glowColor="purple" />
              <p className="modal-text" style={{ textAlign: 'left', padding: '0 10px' }}>
                Welcome to Ganesha's World!<br />
                <br />
                <strong>1. Create a Profile:</strong> Tap "Add Friend" to start.
                <br />
                <strong>2. Pick a Friend:</strong> Choose an animal avatar.
                <br />
                <strong>3. Play:</strong> Tap your profile to continue.
                <br />
                <strong>4. Manage:</strong> A grown-up can edit or delete a profile in the Parent area (Settings, then Explorers).
              </p>
              <PrimaryBtn label="Got it!" onClick={() => setShowInfo(false)} size="md" fullWidth />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CleanProfileSelector;

