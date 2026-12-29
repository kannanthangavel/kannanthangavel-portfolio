import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, RotateCcw, ShieldCheck, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import { UX_QUIZ_BANK, UX_TIPS } from '../../data/uxGameQuestions'

const LOGICAL_W = 720
const LOGICAL_H = 250
const GROUND_Y = 204
const PLAYER_X = 68
const HIGH_SCORE_KEY = 'kt_ux_dash_best'

function playSynthBeep(freq, durationSec, type = 'square', gainVal = 0.045, enabled = true) {
  if (!enabled || typeof window === 'undefined') return
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  try {
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    gain.gain.setValueAtTime(gainVal, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationSec)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + durationSec)
    setTimeout(() => {
      ctx.close().catch(() => {})
    }, durationSec * 1000 + 80)
  } catch {
    // Ignore Web Audio autoplay restrictions cleanly
  }
}

export function UxDinoGameModal({ open, onClose }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const soundEnabledRef = useRef(true)

  const [soundOn, setSoundOn] = useState(true)
  const [gameState, setGameState] = useState('ready') // ready | playing | rescue | gameover
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(HIGH_SCORE_KEY) || 0)
    } catch {
      return 0
    }
  })
  const [activeTip, setActiveTip] = useState(UX_TIPS[0])
  const [unlockedTips, setUnlockedTips] = useState([UX_TIPS[0]])
  const [rescueQuiz, setRescueQuiz] = useState(null)
  const [rescueFeedback, setRescueFeedback] = useState('')

  // Mutable 60fps simulation state inside ref to avoid React re-renders per frame
  const simRef = useRef({
    status: 'ready',
    score: 0,
    speed: 315,
    playerY: GROUND_Y,
    playerVy: 0,
    ducking: false,
    jumpsRemaining: 2,
    obstacles: [],
    orbs: [],
    groundOffset: 0,
    nextObstacleTimer: 0.9,
    nextOrbTimer: 1.5,
    invulnTimer: 0,
    rescueUsed: false,
    tipCursor: 0,
    quizCursor: 0,
    frameTick: 0,
  })

  useEffect(() => {
    soundEnabledRef.current = soundOn
  }, [soundOn])

  // Lock smooth scrolling & Lenis cleanly while playing so Space never scrolls page
  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__portfolioLenis?.stop()
    return () => {
      document.body.style.overflow = prevOverflow
      window.__portfolioLenis?.start()
    }
  }, [open])

  const resetAndStart = useCallback(() => {
    const s = simRef.current
    s.status = 'playing'
    s.score = 0
    s.speed = 320
    s.playerY = GROUND_Y
    s.playerVy = 0
    s.ducking = false
    s.jumpsRemaining = 2
    s.obstacles = []
    s.orbs = []
    s.nextObstacleTimer = 0.85
    s.nextOrbTimer = 1.4
    s.invulnTimer = 0
    s.rescueUsed = false
    s.frameTick = 0
    setScore(0)
    setRescueQuiz(null)
    setRescueFeedback('')
    setUnlockedTips([UX_TIPS[0]])
    setActiveTip(UX_TIPS[0])
    setGameState('playing')
    playSynthBeep(520, 0.08, 'triangle', 0.05, soundEnabledRef.current)
  }, [])

  const triggerJump = useCallback(() => {
    const s = simRef.current
    if (s.status === 'ready' || s.status === 'gameover') {
      resetAndStart()
      return
    }
    if (s.status !== 'playing') return
    if (s.jumpsRemaining > 0) {
      s.ducking = false
      s.playerVy = s.jumpsRemaining === 2 ? -520 : -460
      s.jumpsRemaining -= 1
      playSynthBeep(s.jumpsRemaining === 1 ? 560 : 720, 0.07, 'square', 0.035, soundEnabledRef.current)
    }
  }, [resetAndStart])

  const setDuckState = useCallback((isDucking) => {
    const s = simRef.current
    if (s.status !== 'playing') return
    s.ducking = isDucking
    if (isDucking && s.playerY < GROUND_Y) {
      s.playerVy = Math.max(s.playerVy, 340)
    }
  }, [])

  const handleRescueAnswer = (opt) => {
    if (!rescueQuiz || rescueFeedback) return
    const s = simRef.current
    if (opt.correct) {
      setRescueFeedback(`Shield restored +100 pts — ${rescueQuiz.explanation}`)
      playSynthBeep(680, 0.09, 'triangle', 0.05, soundEnabledRef.current)
      setTimeout(() => {
        s.status = 'playing'
        s.score += 100
        s.invulnTimer = 2.1
        s.obstacles = s.obstacles.filter((o) => o.x > PLAYER_X + 190 || o.x + o.w < PLAYER_X - 40)
        setScore(Math.floor(s.score))
        setRescueQuiz(null)
        setRescueFeedback('')
        setGameState('playing')
      }, 950)
    } else {
      setRescueFeedback(`Incorrect — ${rescueQuiz.explanation}`)
      playSynthBeep(180, 0.2, 'sawtooth', 0.045, soundEnabledRef.current)
      setTimeout(() => {
        s.status = 'gameover'
        setRescueQuiz(null)
        setRescueFeedback('')
        setGameState('gameover')
      }, 1250)
    }
  }

  // Keyboard listener (Space / Up / W jump, Down / S duck, Escape close)
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (simRef.current.status === 'rescue') return

      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        triggerJump()
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault()
        setDuckState(true)
      }
    }

    const onKeyUp = (e) => {
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setDuckState(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [open, onClose, triggerJump, setDuckState])

  // 60fps Canvas Loop
  useEffect(() => {
    if (!open) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = LOGICAL_W * dpr
    canvas.height = LOGICAL_H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let lastTime = performance.now()
    let syncTimer = 0

    const loop = (now) => {
      const dt = Math.min(0.038, (now - lastTime) / 1000)
      lastTime = now
      const s = simRef.current
      const isLight = document.documentElement.classList.contains('light')

      // Physics & Spawns when active
      if (s.status === 'playing') {
        s.frameTick += 1
        s.speed = Math.min(620, 320 + s.score * 0.19)
        s.score += dt * 16
        s.groundOffset = (s.groundOffset + s.speed * dt) % 36
        if (s.invulnTimer > 0) s.invulnTimer = Math.max(0, s.invulnTimer - dt)

        // Runner Vertical Physics
        const gravity = s.ducking ? 2300 : 1480
        s.playerVy += gravity * dt
        s.playerY += s.playerVy * dt
        if (s.playerY >= GROUND_Y) {
          s.playerY = GROUND_Y
          s.playerVy = 0
          s.jumpsRemaining = 2
        }

        // Spawn UX Anti-Pattern Obstacles
        s.nextObstacleTimer -= dt
        if (s.nextObstacleTimer <= 0) {
          const canFly = s.score > 110 && Math.random() > 0.58
          if (canFly) {
            const headHeight = Math.random() > 0.4
            s.obstacles.push({
              kind: 'flyer',
              label: 'Modal Popup',
              color: '#00BAE2',
              x: LOGICAL_W + 24,
              y: headHeight ? GROUND_Y - 34 : GROUND_Y - 68,
              w: 44,
              h: 22,
            })
          } else {
            const tall = Math.random() > 0.55
            const isPink = Math.random() > 0.5
            s.obstacles.push({
              kind: 'spike',
              label: isPink ? 'Clutter' : 'Bad Contrast',
              color: isPink ? '#F100CB' : '#FF8709',
              x: LOGICAL_W + 24,
              y: GROUND_Y,
              w: tall ? 24 : 32,
              h: tall ? 44 : 28,
            })
          }
          const minGap = Math.max(0.68, 1.38 - s.score * 0.0008)
          s.nextObstacleTimer = minGap + Math.random() * 0.65
        }

        // Spawn Collectible Knowledge Orbs
        s.nextOrbTimer -= dt
        if (s.nextOrbTimer <= 0) {
          const highArc = Math.random() > 0.45
          s.orbs.push({
            x: LOGICAL_W + 30,
            y: highArc ? GROUND_Y - 76 : GROUND_Y - 34,
            r: 10,
            collected: false,
          })
          s.nextOrbTimer = 2.1 + Math.random() * 1.4
        }

        // Move Obstacles & Check Forgiving AABB Hitbox
        const pW = s.ducking ? 34 : 26
        const pH = s.ducking ? 22 : 38
        const pBox = {
          x: PLAYER_X + 4,
          y: s.playerY - pH + 3,
          w: pW - 8,
          h: pH - 6,
        }

        let crashed = false
        s.obstacles = s.obstacles.filter((obs) => {
          obs.x -= s.speed * dt
          const obsBox =
            obs.kind === 'flyer'
              ? { x: obs.x + 4, y: obs.y - obs.h + 4, w: obs.w - 8, h: obs.h - 6 }
              : { x: obs.x + 3, y: obs.y - obs.h + 4, w: obs.w - 6, h: obs.h - 6 }

          const overlap =
            pBox.x < obsBox.x + obsBox.w &&
            pBox.x + pBox.w > obsBox.x &&
            pBox.y < obsBox.y + obsBox.h &&
            pBox.y + pBox.h > obsBox.y

          if (overlap && s.invulnTimer <= 0) {
            crashed = true
          }
          return obs.x + obs.w > -20
        })

        // Collect UX Knowledge Orbs
        s.orbs = s.orbs.filter((orb) => {
          orb.x -= s.speed * dt
          const dx = PLAYER_X + pW / 2 - orb.x
          const dy = s.playerY - pH / 2 - orb.y
          if (!orb.collected && Math.hypot(dx, dy) < orb.r + 18) {
            orb.collected = true
            s.score += 50
            s.tipCursor = (s.tipCursor + 1) % UX_TIPS.length
            const learned = UX_TIPS[s.tipCursor]
            setActiveTip(learned)
            setUnlockedTips((prev) =>
              prev.some((t) => t.law === learned.law) ? prev : [...prev, learned]
            )
            playSynthBeep(840, 0.09, 'sine', 0.055, soundEnabledRef.current)
            return false
          }
          return orb.x + orb.r > -10
        })

        if (crashed) {
          playSynthBeep(195, 0.16, 'sawtooth', 0.05, soundEnabledRef.current)
          if (!s.rescueUsed) {
            s.rescueUsed = true
            s.status = 'rescue'
            const q = UX_QUIZ_BANK[s.quizCursor % UX_QUIZ_BANK.length]
            s.quizCursor += 1
            setRescueQuiz(q)
            setScore(Math.floor(s.score))
            setGameState('rescue')
          } else {
            s.status = 'gameover'
            const finalScore = Math.floor(s.score)
            setScore(finalScore)
            setBestScore((prev) => {
              const next = Math.max(prev, finalScore)
              try {
                localStorage.setItem(HIGH_SCORE_KEY, String(next))
              } catch {
                // Ignore storage quota errors
              }
              return next
            })
            setGameState('gameover')
          }
        }

        syncTimer += dt
        if (syncTimer > 0.08) {
          syncTimer = 0
          setScore(Math.floor(s.score))
        }
      }

      // Draw Canvas Background
      ctx.fillStyle = isLight ? '#FAF8EE' : '#0E100F'
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H)

      // Subtle Blueprint Dot Grid
      ctx.fillStyle = isLight ? 'rgba(14,16,15,0.08)' : 'rgba(255,252,225,0.07)'
      for (let gx = 18; gx < LOGICAL_W; gx += 32) {
        for (let gy = 22; gy < GROUND_Y - 12; gy += 32) {
          ctx.fillRect(gx, gy, 1.5, 1.5)
        }
      }

      // Ground Wireframe Track + Scrolling Ticks
      ctx.strokeStyle = isLight ? '#047857' : '#0AE448'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, GROUND_Y)
      ctx.lineTo(LOGICAL_W, GROUND_Y)
      ctx.stroke()

      ctx.fillStyle = isLight ? 'rgba(14,16,15,0.22)' : 'rgba(187,186,166,0.28)'
      for (let tx = -s.groundOffset; tx < LOGICAL_W; tx += 36) {
        ctx.fillRect(tx, GROUND_Y + 8, 12, 2)
        ctx.fillRect(tx + 18, GROUND_Y + 15, 6, 2)
      }

      // Draw Knowledge Orbs
      for (const orb of s.orbs) {
        ctx.save()
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.r + 4, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(10, 228, 72, 0.22)'
        ctx.fill()

        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2)
        ctx.fillStyle = '#0AE448'
        ctx.fill()

        ctx.fillStyle = '#0E100F'
        ctx.font = 'bold 11px monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('UX', orb.x, orb.y + 0.5)
        ctx.restore()
      }

      // Draw Obstacles (Anti-patterns)
      for (const obs of s.obstacles) {
        ctx.save()
        ctx.fillStyle = obs.color
        if (obs.kind === 'flyer') {
          const topY = obs.y - obs.h
          ctx.beginPath()
          ctx.roundRect(obs.x, topY, obs.w, obs.h, 6)
          ctx.fill()
          // Mini popup X stripes
          ctx.fillStyle = '#0E100F'
          ctx.fillRect(obs.x + 8, topY + 6, obs.w - 16, 3)
          ctx.fillRect(obs.x + 12, topY + 12, obs.w - 24, 3)
        } else {
          const topY = obs.y - obs.h
          ctx.beginPath()
          ctx.roundRect(obs.x, topY, obs.w, obs.h, [6, 6, 0, 0])
          ctx.fill()
          // Tiny hazard bar accent
          ctx.fillStyle = isLight ? '#FAF8EE' : '#0E100F'
          ctx.fillRect(obs.x + 5, topY + 6, obs.w - 10, 4)
        }
        ctx.restore()
      }

      // Draw Vector UX Runner Bot (Dino-style crisp geometric sprite)
      const pW = s.ducking ? 34 : 26
      const pH = s.ducking ? 22 : 38
      const rx = PLAYER_X
      const ry = s.playerY - pH
      const blink = s.invulnTimer > 0 && Math.floor(s.invulnTimer * 12) % 2 === 0

      if (!blink) {
        ctx.save()
        // Shield Aura when protected
        if (s.invulnTimer > 0) {
          ctx.strokeStyle = '#00BAE2'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.arc(rx + pW / 2, ry + pH / 2, 26, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Torso / Head
        ctx.fillStyle = isLight ? '#047857' : '#0AE448'
        ctx.beginPath()
        ctx.roundRect(rx, ry, pW, pH - 8, 7)
        ctx.fill()

        // Glowing Visor Eye
        ctx.fillStyle = isLight ? '#FFFFFF' : '#0E100F'
        ctx.fillRect(rx + pW - 11, ry + 6, 8, 5)
        ctx.fillStyle = '#00BAE2'
        ctx.fillRect(rx + pW - 6, ry + 7, 3, 3)

        // Running Legs Alternation
        ctx.fillStyle = isLight ? '#0E100F' : '#FFFCE1'
        const legSwap = s.status === 'playing' && s.playerY >= GROUND_Y ? Math.floor(s.frameTick / 6) % 2 : 0
        ctx.fillRect(rx + 4, GROUND_Y - 8 - (legSwap === 0 ? 3 : 0), 6, 8)
        ctx.fillRect(rx + pW - 11, GROUND_Y - 8 - (legSwap === 1 ? 3 : 0), 6, 8)
        ctx.restore()
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [open])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ux-game-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="preserve-dark relative w-full max-w-3xl rounded-[24px] border border-[#42433D] bg-[#121514] p-5 sm:p-6 shadow-2xl text-[#FFFCE1]">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0AE448]/15 text-[#0AE448]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 id="ux-game-title" className="font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
                UX Sprint Runner
              </h2>
              <p className="text-[11px] text-[#BBBAA6]">
                Dodge friction patterns &amp; collect golden <span className="text-[#0AE448] font-semibold">UX</span> orbs to unlock product design laws.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-full border border-[#42433D] bg-[#0E100F] px-3 py-1 font-mono text-xs flex items-center gap-3">
              <span className="text-[#0AE448] font-semibold">
                {String(score).padStart(5, '0')}
              </span>
              <span className="text-[#BBBAA6]">
                BEST {String(bestScore).padStart(5, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSoundOn((prev) => !prev)}
              aria-label={soundOn ? 'Mute game audio' : 'Unmute game audio'}
              className="w-8 h-8 rounded-full border border-[#42433D] bg-[#0E100F] flex items-center justify-center text-[#BBBAA6] hover:text-[#FFFCE1] cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close game modal"
              className="w-8 h-8 rounded-full border border-[#42433D] bg-[#0E100F] flex items-center justify-center text-[#BBBAA6] hover:text-[#0AE448] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live UX Knowledge Gain Toast */}
        <div className="mb-3 rounded-xl border border-[#0AE448]/35 bg-[#0E100F] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <span className="font-mono font-semibold text-[#0AE448] mr-2">
              {activeTip.law}:
            </span>
            <span className="text-[#FFFCE1]/90">{activeTip.tip}</span>
          </div>
          <span className="font-mono text-[10px] text-[#00BAE2] shrink-0">
            {unlockedTips.length} / {UX_TIPS.length} Laws Unlocked
          </span>
        </div>

        {/* Game Canvas Stage + Overlays */}
        <div className="relative rounded-2xl overflow-hidden border border-[#42433D]/80 bg-[#0E100F]">
          <canvas
            ref={canvasRef}
            onClick={triggerJump}
            className="block w-full aspect-[720/250] cursor-pointer touch-manipulation"
          />

          {gameState === 'ready' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0E100F]/65 backdrop-blur-[2px] p-4 text-center">
              <p className="font-display text-lg sm:text-xl font-semibold text-[#FFFCE1]">
                Ready to Sprint Through Friction?
              </p>
              <p className="mt-1 text-xs text-[#BBBAA6]">
                Press <kbd className="rounded bg-[#191919] px-1.5 py-0.5 border border-[#42433D] font-mono text-[#0AE448]">Space</kbd> / <kbd className="rounded bg-[#191919] px-1.5 py-0.5 border border-[#42433D] font-mono">↑</kbd> to Jump · <kbd className="rounded bg-[#191919] px-1.5 py-0.5 border border-[#42433D] font-mono">↓</kbd> to Duck Modal Popups
              </p>
              <button
                type="button"
                onClick={resetAndStart}
                className="mt-4 rounded-full bg-[#0AE448] px-5 py-2 text-xs font-semibold text-[#0E100F] hover:brightness-110 cursor-pointer"
              >
                Start Game
              </button>
            </div>
          )}

          {gameState === 'rescue' && rescueQuiz && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0E100F]/92 backdrop-blur-sm p-4 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00BAE2]/15 border border-[#00BAE2]/40 px-3 py-0.5 text-[10px] font-mono font-semibold text-[#00BAE2] mb-2">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Design Rescue Challenge · +100 Bonus</span>
              </span>
              <p className="font-display text-sm sm:text-base font-semibold text-[#FFFCE1] max-w-lg">
                {rescueQuiz.question}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
                {rescueQuiz.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(rescueFeedback)}
                    onClick={() => handleRescueAnswer(opt)}
                    className="rounded-full border border-[#42433D] bg-[#141716] px-4 py-1.5 text-xs font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448] cursor-pointer transition-colors"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {rescueFeedback && (
                <p className="mt-3 text-xs font-medium text-[#0AE448] max-w-md">
                  {rescueFeedback}
                </p>
              )}
            </div>
          )}

          {gameState === 'gameover' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0E100F]/90 backdrop-blur-sm p-4 text-center">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF8709]">
                Sprint Complete · Score {score}
              </p>
              <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#FFFCE1]">
                You unlocked {unlockedTips.length} UX Knowledge Laws
              </p>
              <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 max-w-lg">
                {unlockedTips.slice(0, 5).map((t) => (
                  <span
                    key={t.law}
                    className="rounded-full border border-[#0AE448]/40 bg-[#0AE448]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#0AE448]"
                  >
                    {t.law}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={resetAndStart}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0AE448] px-5 py-2 text-xs font-semibold text-[#0E100F] hover:brightness-110 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play Again</span>
              </button>
            </div>
          )}
        </div>

        {/* Bottom Interactive Controls (Touch / Desktop Quick Hint) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-[#BBBAA6]">
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#FF8709]" /> Orange/Pink: Jump
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#00BAE2] ml-2" /> Blue Popup: Duck
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0AE448] ml-2" /> UX Orb: +50 &amp; Tip
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onMouseDown={() => setDuckState(true)}
              onMouseUp={() => setDuckState(false)}
              onMouseLeave={() => setDuckState(false)}
              onTouchStart={(e) => {
                e.preventDefault()
                setDuckState(true)
              }}
              onTouchEnd={() => setDuckState(false)}
              className="rounded-full border border-[#42433D] bg-[#0E100F] px-3.5 py-1.5 text-xs font-medium text-[#FFFCE1] active:border-[#00BAE2] inline-flex items-center gap-1 cursor-pointer select-none"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#00BAE2]" aria-hidden="true" />
              <span>Duck</span>
            </button>

            <button
              type="button"
              onClick={triggerJump}
              className="rounded-full bg-[#0AE448] px-4 py-1.5 text-xs font-semibold text-[#0E100F] inline-flex items-center gap-1 cursor-pointer select-none"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Jump</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
