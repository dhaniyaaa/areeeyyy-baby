import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'

const chapters = [
  { id: 'photos', title: 'Our Photos', label: '16 little memories', note: 'A year in snapshots, all my favorites.', action: 'Open the album', background: 'bg-[#eedbd3]' },
  { id: 'audio', title: 'A Voice Note', label: 'A little wish', note: 'A few things I wanted to say out loud.', action: 'Hear my voice note', background: 'bg-[#eddfc0]' },
  { id: 'letter', title: 'A Letter', label: '1 love letter', note: 'A few things I want you to keep.', action: 'Break the seal', background: 'bg-[#e7c6bd]' },
] as const
type Chapter = (typeof chapters)[number]['id']
type IconName = 'heart' | 'arrow' | 'back' | 'close' | 'photo' | 'music' | 'mute' | 'next' | 'sparkle'

const tracks = ['Jaan Ho Meri', 'Khat', 'Pyari Amaanat', 'Main Rang Sharbaton Ka', 'august', 'Until I Found You']
const assetUrl = (file: string) => `${import.meta.env.BASE_URL}assets/${encodeURIComponent(file)}`
const voicePath = assetUrl('voice.m4a')
const waveform = [14, 24, 18, 36, 48, 26, 64, 43, 30, 55, 74, 45, 27, 54, 39, 64, 50, 26, 39, 21, 28, 14]
const photos = Array.from({ length: 16 }, (_, index) => `adu${index + 1}`)
const fallbackLetter = [
  `Happy one year, baby. I kept thinking about what to get you, and I landed on this: a place to put the photos I want to look at again, the songs that make me reach for my phone to text you, and the things I never quite get to the end of saying out loud.`,
  `I love how “Aditi” turns into “aduuu” when I want your attention, and “baby” about three seconds later. I love that even when there's nothing to report, you're still the person I want to tell about my day. Sometimes the best part is just getting to say goodnight to you.`,
  `I'm glad we get to be silly together. And I'm glad we get to be serious together too. Thank you for letting me be both with you, my cutie babie. If I could go back and give myself one little spoiler about this year, it'd be how easy it would become to say, “Wait, I want to tell Aditi.”`,
  `Here's to more blurry photos, songs sent with absolutely no explanation, and all the days we haven't met yet. Happy anniversary, my love. One year down, and I still like you so, so much.`,
]
const two = (n: number) => String(n).padStart(2, '0')
const heartPath = 'M12 20.5 4.2 13a4.5 4.5 0 0 1 0-6.4 4.6 4.6 0 0 1 6.5 0L12 8l1.3-1.4a4.6 4.6 0 0 1 6.5 0 4.5 4.5 0 0 1 0 6.4Z'

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    heart: <path d={heartPath} />,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    back: <path d="M20 12H5m6-6-6 6 6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    photo: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="15.5" cy="8.5" r="1.25" /></>,
    music: <><path d="M9 18V5l11-2v13M9 9l11-2" /><ellipse cx="6" cy="18" rx="3" ry="2" /><ellipse cx="17" cy="16" rx="3" ry="2" /></>,
    mute: <><path d="M4 10h3l5-4v12l-5-4H4zm12 0 5 5m0-5-5 5" /></>,
    next: <path d="m5 5 10 7-10 7Zm13 0v14" />,
    sparkle: <path d="M12 0c.9 8.7 3.3 11.1 12 12-8.7.9-11.1 3.3-12 12C11.1 15.3 8.7 12.9 0 12 8.7 11.1 11.1 8.7 12 0Z" fill="currentColor" stroke="none" />,
  }
  return <svg aria-hidden="true" className={`shrink-0 ${className.includes('size-') ? '' : 'size-5'} ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Sprig({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 230 260" fill="none" className={className} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M36 244c33-36 69-65 96-106 17-26 29-59 33-93M50 229c28-42 31-83 19-124m-9 117c45-27 85-37 139-40M73 212c35-36 49-79 38-124" />
      <path d="M75 193c-20-14-30-34-26-52 18 11 25 26 26 52Zm3-21c16-16 20-35 12-53-12 15-15 29-12 53Zm29-3c-21-14-25-32-21-49 15 10 22 24 21 49Zm9-18c15-11 21-29 17-44-13 10-18 24-17 44Zm19-18c-11-19-10-35-3-46 9 12 11 30 3 46Zm14-24c21-7 31-22 33-38-18 6-28 20-33 38Zm10-27c-14-7-23-22-20-38 13 7 20 21 20 38Zm-45 117c13-19 29-26 44-23-8 15-23 21-44 23Zm21-4c16 3 30 14 34 27-17-1-29-10-34-27Zm22-8c14-15 29-19 43-13-8 10-24 15-43 13Zm14-2c19 2 34 12 39 23-18 1-32-8-39-23Z" />
      <path d="M166 45c-8-2-17-12-15-19 3-8 13 0 15 8-3-11 1-22 7-19 7 3 5 15-1 22 9-7 21-7 22-1 1 6-12 12-23 10 11 3 17 11 13 16-5 5-15-3-18-12-3 9-10 14-14 9-4-5 3-13 14-14Z" />
      <path d="M70 106c-9-1-19-8-18-15 1-6 12-3 17 4-4-11-2-21 4-20 6 2 7 13 2 22 7-9 16-11 19-6 2 6-8 13-19 14 10 2 16 9 14 13-3 5-12 1-17-9-1 10-6 15-11 12-4-4 1-11 9-15Z" />
      <path d="M110 88c-8-8-9-19-4-23 4-3 10 4 10 11 4-8 10-10 13-6 3 5-4 13-12 17 4 2 5 7 2 9-3 2-7-2-9-8Z" />
      <path d="M38 107v16m-8-8h16m156-58v20m-10-10h20M210 145v12m-6-6h12M28 184v12m-6-6h12" opacity=".8" />
      <circle cx="192" cy="122" r="2" fill="currentColor" /><circle cx="99" cy="49" r="2" fill="currentColor" /><circle cx="51" cy="203" r="1.5" fill="currentColor" />
    </svg>
  )
}

function ChapterArt({ chapter, className = '' }: { chapter: Chapter; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="290" height="166" viewBox="0 0 290 166" fill="none">
      <g stroke="#8a4246" strokeLinecap="round" opacity=".8">
        <path d="M56 51v18m-9-9h18m174 49v16m-8-8h16M249 37v12m-6-6h12M44 117v10m-5-5h10" />
        <circle cx="68" cy="105" r="1.5" fill="#8a4246" /><circle cx="222" cy="49" r="1.5" fill="#8a4246" />
      </g>
      {chapter === 'photos' && <>
        <g transform="rotate(-15 112 79)">
          <rect x="75" y="24" width="83" height="109" rx="2" fill="#774049" opacity=".13" transform="translate(2 4)" />
          <rect x="75" y="24" width="83" height="109" rx="2" fill="#fbf9f6" stroke="#9a6260" />
          <path fill="#c5867e" d="M81 31h71v79H81z" />
          <path d="m81 92 22-22 15 13 18-23 16 19v31H81z" fill="#ab6968" />
          <circle cx="101" cy="52" r="8" fill="#f3e8c8" />
        </g>
        <g transform="rotate(12 169 85)">
          <rect x="130" y="29" width="89" height="112" rx="2" fill="#774049" opacity=".15" transform="translate(2 4)" />
          <rect x="130" y="29" width="89" height="112" rx="2" fill="#fbf9f6" stroke="#9a6260" />
          <path fill="#d4a59a" d="M137 36h75v79h-75z" />
          <path d="M175 96c-16-9-28-19-27-31 1-11 18-16 27-3 8-13 26-8 27 3 1 12-11 22-27 31Z" fill="#6b3037" />
          <path d="M159 126h31" stroke="#b8887f" strokeLinecap="round" />
        </g>
        <path d="m152 22 33 6-2 13-34-6Z" fill="#e4c48b" opacity=".8" />
      </>}
      {chapter === 'audio' && <>
        <path d="M79 31h107v107H79z" fill="#875257" opacity=".17" transform="rotate(-9 132 85) translate(1 4)" />
        <g transform="translate(160 83)">
          <circle r="57" fill="#53252b" /><circle r="51" stroke="#ad7a75" strokeWidth=".75" /><circle r="46" stroke="#ad7a75" strokeWidth=".75" /><circle r="40" stroke="#ad7a75" strokeWidth=".75" /><circle r="35" stroke="#ad7a75" strokeWidth=".75" />
          <path d="m0 0 43-33a54 54 0 0 1 10 20Zm0 0-43 33a54 54 0 0 1-10-20Z" fill="#fbf9f6" opacity=".12" />
          <circle r="21" fill="#d4a59a" /><circle r="16" stroke="#6b3037" strokeWidth=".75" /><circle r="3" fill="#53252b" />
        </g>
        <g transform="rotate(-9 112 83)">
          <rect x="74" y="27" width="92" height="112" rx="3" fill="#6b3037" stroke="#53252b" />
          <rect x="80" y="33" width="80" height="100" rx="1" stroke="#d4a59a" strokeWidth=".7" />
          <path d="M120 111c-7-9-32-21-26-38 5-12 20-12 26 0 7-12 22-12 27 0 6 17-19 29-27 38Z" fill="#d4a59a" />
          <path d="M108 51h24m-19 71h14" stroke="#f3e8c8" strokeLinecap="round" />
        </g>
        <path d="M224 84V66l10-3v15" stroke="#6b3037" strokeWidth="1.2" strokeLinecap="round" /><ellipse cx="221" cy="85" rx="4" ry="2.5" fill="#6b3037" /><ellipse cx="231" cy="79" rx="4" ry="2.5" fill="#6b3037" />
      </>}
      {chapter === 'letter' && <>
        <g transform="rotate(-8 146 86)" stroke="#966464" strokeLinejoin="round">
          <rect x="74" y="59" width="144" height="77" rx="3" fill="#875257" opacity=".16" transform="translate(2 5)" />
          <path d="m75 63 70-40 71 40v68H75Z" fill="#bc817a" />
          <rect x="91" y="29" width="108" height="80" rx="2" fill="#fbf9f6" />
          <path d="M108 62h75m-75 8h75m-75 8h50" stroke="#d4a59a" />
          <path d="M75 63v70h142V63l-71 41Z" fill="#f3e8c8" />
          <path d="m75 133 50-43m92 43-50-43" />
          <path d="M75 63l64 48q7 5 14 0l64-48" fill="#f3e8c8" />
          <path d="M160 105c0 9-5 14-14 14-12 1-16-5-16-14 0-8 6-15 16-14 8-1 15 5 14 14Z" fill="#6b3037" stroke="#a36062" />
          <circle cx="145" cy="105" r="10" stroke="#d4a59a" strokeWidth=".65" />
          <path d="m145 110-5-5c-2-4 3-6 5-2 3-4 8-2 6 2Z" fill="#f3e8c8" stroke="none" />
        </g>
        <path d="M224 96c-8 5-15 9-23 18m12-9c-2-8 0-13 4-16 2 6 0 12-4 16Zm-2 2c7-3 13-2 16 1-5 5-11 4-16-1Z" stroke="#6b3037" strokeLinecap="round" />
      </>}
    </svg>
  )
}

function Divider() {
  return <div aria-hidden="true" className="mx-auto flex w-36 items-center justify-center gap-3 text-wine"><span className="h-px flex-1 bg-rose" /><Icon name="heart" className="size-4 fill-wine" /><span className="h-px flex-1 bg-rose" /></div>
}

function Modal({ children, onClose, title, onKey }: { children: ReactNode; onClose: () => void; title: string; onKey?: (direction: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close() }
  }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }} onKeyDown={event => {
      if (onKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        onKey(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,680px)] overflow-auto rounded-xl bg-paper p-0 text-wine shadow-2xl backdrop:bg-[#36181ddd]">
      <div className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-rose/60 pb-2">
          <span className="text-sm font-bold uppercase tracking-[.16em]">{title}</span>
          <button type="button" aria-label="Close dialog" onClick={onClose} className="grid size-11 place-items-center rounded-full border border-rose hover:bg-cream"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function Photo({ name, source }: { name: string; source?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className="grid size-full min-h-24 place-content-center justify-items-center gap-2 bg-[#eedbd3] px-3 py-4 text-center text-sm font-medium"><Icon name="photo" />{name}</span>
    : <img className="size-full object-contain" loading="lazy" alt={`Anniversary photo ${name.slice(3)}`} src={source ?? assetUrl(`${name}.jpeg`)} onError={() => setFailed(true)} />
}

function VoiceArt({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 260 120" className={className} fill="none">
    <ellipse cx="130" cy="60" rx="105" ry="47" stroke="currentColor" strokeOpacity=".27" />
    <ellipse cx="130" cy="60" rx="111" ry="52" stroke="currentColor" strokeOpacity=".15" />
    {waveform.map((height, i) => <path key={i} d={`M${46 + i * 8} ${60 - height / 2}v${height}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />)}
    <path d="M27 19v14m-7-7h14m201 53v16m-8-8h16" stroke="currentColor" strokeLinecap="round" />
  </svg>
}

function App() {
  const [view, setView] = useState<Chapter | 'home'>('home')
  const [track, setTrack] = useState(0)
  const [musicOn, setMusicOn] = useState(true)
  const [musicStatus, setMusicStatus] = useState<'ready' | 'playing' | 'quiet' | 'unavailable' | 'blocked'>('ready')
  const [voiceSource, setVoiceSource] = useState(voicePath)
  const [voiceError, setVoiceError] = useState(false)
  const music = useRef<HTMLAudioElement>(null)
  const voice = useRef<HTMLAudioElement>(null)
  const musicWanted = useRef(true)
  const musicStarted = useRef(false)
  const trackIndex = useRef(0)
  const playRequest = useRef(0)
  const [photo, setPhoto] = useState<number | null>(null)
  const [palette, setPalette] = useState(false)
  const [opened, setOpened] = useState(false)
  const [uploads, setUploads] = useState<Record<string, string>>({})
  const [uploadNote, setUploadNote] = useState('')
  const uploadUrls = useRef<string[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const routeChanged = useRef(false)
  const letterToggled = useRef(false)
  const sealButton = useRef<HTMLButtonElement>(null)
  const letterTitle = useRef<HTMLHeadingElement>(null)
  const [letter, setLetter] = useState<string[] | null>(null)
  const chapter = chapters.find(item => item.id === view)

  useEffect(() => () => uploadUrls.current.forEach(url => URL.revokeObjectURL(url)), [])
  useEffect(() => {
    let cancelled = false
    fetch(assetUrl('letter.txt'))
      .then(response => response.ok ? response.text() : Promise.reject(new Error('missing')))
      .then(text => {
        const paragraphs = text.replace(/\r\n/g, '\n').split(/\n\s*\n/).map(part => part.trim()).filter(Boolean)
        if (!paragraphs.length || paragraphs[0].startsWith('<')) throw new Error('empty')
        if (!cancelled) setLetter(paragraphs)
      })
      .catch(() => { if (!cancelled) setLetter(fallbackLetter) })
    return () => { cancelled = true }
  }, [])
  useEffect(() => {
    if (routeChanged.current) heading.current?.focus()
  }, [view])
  useEffect(() => {
    if (letterToggled.current) {
      (opened ? letterTitle.current : sealButton.current)?.focus()
      letterToggled.current = false
    }
  }, [opened])

  function navigate(next: Chapter | 'home') {
    if (next === view) return
    if (!musicStarted.current && musicWanted.current) {
      void playMusic()
    } else if (view === 'audio' && voice.current && !voice.current.paused) {
      voice.current.pause()
      resumeAfterVoice()
    }
    routeChanged.current = true
    setView(next)
    window.scrollTo(0, 0)
  }

  async function playMusic(start = trackIndex.current) {
    const player = music.current
    if (!player || !musicWanted.current) return
    musicStarted.current = true
    player.volume = 0.25
    const request = ++playRequest.current

    for (let offset = 0; offset < tracks.length; offset++) {
      const index = (start + offset) % tracks.length
      trackIndex.current = index
      setTrack(index)
      if (voice.current && !voice.current.paused) {
        setMusicStatus('quiet')
        return
      }
      const source = assetUrl(`${tracks[index]}.mp3`)
      if (player.getAttribute('src') !== source) {
        player.src = source
      } else if (player.error) {
        player.load()
      }
      try {
        await player.play()
        if (playRequest.current === request) setMusicStatus('playing')
        return
      } catch (error) {
        if (playRequest.current !== request) return
        if (error instanceof DOMException && error.name === 'NotAllowedError') {
          setMusicStatus('blocked')
          return
        }
      }
    }
    if (playRequest.current === request) setMusicStatus('unavailable')
  }

  function toggleMusic() {
    if (musicWanted.current && (musicStatus === 'playing' || musicStatus === 'quiet')) {
      musicWanted.current = false
      setMusicOn(false)
      playRequest.current++
      music.current?.pause()
      setMusicStatus('ready')
    } else {
      musicWanted.current = true
      setMusicOn(true)
      void playMusic()
    }
  }

  function pauseForVoice() {
    playRequest.current++
    music.current?.pause()
    if (musicWanted.current) setMusicStatus('quiet')
  }

  function resumeAfterVoice() {
    if (musicWanted.current && musicStarted.current && musicStatus === 'quiet') void playMusic()
  }

  function addVoice(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    const source = URL.createObjectURL(file)
    uploadUrls.current.push(source)
    setVoiceError(false)
    setVoiceSource(source)
    event.target.value = ''
  }

  function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const sources: Record<string, string> = {}
    for (const file of Array.from(event.target.files ?? [])) {
      const name = file.name.replace(/\.[^.]+$/, '').toLowerCase()
      if (!photos.includes(name) || !file.type.startsWith('image/')) continue
      const url = URL.createObjectURL(file)
      uploadUrls.current.push(url)
      sources[name] = url
    }
    const count = Object.keys(sources).length
    setUploads(previous => ({ ...previous, ...sources }))
    setUploadNote(count ? `${count} ${count === 1 ? 'photo' : 'photos'} added for this visit.` : 'Choose image files named adu1 through adu16.')
    event.target.value = ''
  }

  function stepPhoto(direction: number) {
    setPhoto(index => index === null ? null : (index + direction + photos.length) % photos.length)
  }

  function toggleLetter(next: boolean) {
    letterToggled.current = true
    setOpened(next)
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full flex-col border-t-[5px] border-wine pt-[env(safe-area-inset-top)]">
      <audio ref={music} preload="none" onEnded={() => { void playMusic((trackIndex.current + 1) % tracks.length) }} />
      <header className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 border-b border-rose/55 px-4 py-2 sm:px-10 lg:px-14">
        <button type="button" onClick={() => navigate('home')} className="flex min-h-11 shrink-0 items-center gap-2.5 text-left" aria-label="For Aditi, home">
          <span className="grid size-9 place-items-center rounded-full bg-wine text-cream"><Icon name="heart" className="size-4 fill-cream" /></span>
          <span className="font-display text-xl font-semibold">For Aditi<span className="text-[#965a59]">.</span></span>
        </button>
        <p className="flex items-center gap-2 text-right text-sm font-bold uppercase tracking-[.14em] sm:tracking-[.21em]"><Icon name="sparkle" className="hidden size-3 sm:block" /> The anniversary edition</p>
      </header>

      {view === 'home' ? (
        <main className="grow">
          <section className="relative isolate overflow-hidden border-b border-rose/35 bg-[radial-gradient(ellipse_at_50%_90%,#f6e9df_0%,#fbf9f6_72%)] px-4 pt-7 pb-6 text-center sm:pt-12 sm:pb-11">
            <Sprig className="pointer-events-none absolute bottom-1 left-[max(1%,calc(50%-610px))] -z-10 hidden w-[clamp(120px,20vw,255px)] -rotate-6 text-[#a96363] md:block" />
            <Sprig className="pointer-events-none absolute right-[max(1%,calc(50%-610px))] bottom-1 -z-10 hidden w-[clamp(120px,20vw,255px)] rotate-6 -scale-x-100 text-[#a96363] md:block" />
            <div className="mx-auto mb-4 flex w-fit items-center gap-2.5 rounded-full border border-rose bg-paper px-4 py-1.5 text-sm font-bold uppercase tracking-[.16em] sm:mb-5 sm:py-2">
              <Icon name="sparkle" className="size-3" /> Chapter One <Icon name="sparkle" className="size-3" />
            </div>
            <h1 ref={heading} tabIndex={-1} className="font-display text-[clamp(2.65rem,11vw,3.5rem)] leading-[1.04] font-semibold tracking-[-.065em] focus:outline-none sm:text-[clamp(3.5rem,8vw,7.25rem)]">One Year <em className="font-medium whitespace-nowrap">of Us</em></h1>
            <p className="mt-2 font-display text-[clamp(1.3rem,4.5vw,2rem)] leading-snug italic sm:mt-4">Happy anniversary, aduuu&lt;3</p>
            <p className="mx-auto mt-3 max-w-[360px] text-[15px] leading-relaxed text-ink sm:mt-4 sm:text-base">A little corner of the internet for my favorite person. I made it just for you, baby.</p>
            <div className="mt-4 sm:mt-6"><Divider /></div>
          </section>
          <section aria-labelledby="choose" className="mx-auto max-w-[1152px] px-4 pt-5 pb-7 sm:px-8 sm:pt-8 sm:pb-12">
            <div className="mb-4 flex items-center gap-3 text-center sm:mb-5 sm:gap-6">
              <span className="h-px flex-1 bg-rose/75" />
              <h2 id="choose" className="shrink-0 text-sm font-bold uppercase tracking-[.18em] sm:tracking-[.24em]">Pick a little surprise</h2>
              <span className="h-px flex-1 bg-rose/75" />
            </div>
            <div className="grid gap-3 md:grid-cols-3 md:gap-5 lg:gap-6">
              {chapters.map((item, index) => (
                <button key={item.id} type="button" aria-label={`${item.action}: ${item.title}`} onClick={() => navigate(item.id)} className="group grid min-w-0 grid-cols-[clamp(78px,24vw,120px)_minmax(0,1fr)] overflow-hidden rounded-xl border border-rose/80 bg-paper text-left shadow-[0_5px_15px_#6b30370c] transition-shadow hover:shadow-[0_10px_23px_#6b303720] md:block">
                  <div className={`relative isolate grid min-h-24 place-items-center overflow-hidden border-r border-rose/70 pt-3 md:h-[174px] md:border-r-0 md:border-b md:pt-0 ${item.background}`}>
                    <div aria-hidden="true" className="absolute inset-1.5 -z-10 rounded-md border border-wine/17 md:inset-2" />
                    <span className="absolute top-2 left-2 text-sm font-bold tracking-wide md:top-4 md:left-4">0{index + 1}</span>
                    {item.id === 'audio' ? <VoiceArt className="h-auto w-[98%] md:w-[min(88%,260px)]" /> : <ChapterArt chapter={item.id} className="h-auto w-[133%] max-w-none md:h-[156px] md:w-[min(94%,290px)]" />}
                  </div>
                  <div className="relative self-center py-2.5 pl-3 pr-10 md:px-5 md:pt-4 md:pb-5">
                    <p className="text-sm font-bold uppercase tracking-[.07em] md:tracking-[.13em]">{item.label}</p>
                    <h3 className="mt-0.5 font-display text-[clamp(1.35rem,5vw,1.65rem)] leading-tight font-semibold tracking-tight md:mt-1 md:pr-10 md:text-[clamp(1.7rem,3vw,2.15rem)]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-ink md:mt-1.5 md:pr-10 md:leading-relaxed">{item.note}</p>
                    <span aria-hidden="true" className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-rose transition-colors group-hover:bg-wine group-hover:text-paper md:top-auto md:right-4 md:bottom-5 md:size-11 md:translate-y-0"><Icon name="arrow" className="size-4 md:size-5" /></span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </main>
      ) : (
        <main className="mx-auto w-full max-w-[1152px] grow px-4 pt-4 pb-9 sm:px-8 sm:pt-5 sm:pb-14">
          <button type="button" onClick={() => navigate('home')} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rose px-4 text-sm font-bold hover:bg-cream"><Icon name="back" /> Back to surprises</button>
          <header className="mx-auto mt-6 mb-8 max-w-xl text-center">
            <p className="text-sm font-bold uppercase tracking-[.18em]">{chapter?.label}</p>
            <h1 ref={heading} tabIndex={-1} className="mt-2 font-display text-[clamp(2.8rem,7vw,5rem)] font-semibold tracking-tight focus:outline-none">{chapter?.title}</h1>
            <p className="mt-2 mb-5 text-base text-ink">{chapter?.note}</p>
            <Divider />
          </header>
          {view === 'photos' && <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="text-sm text-ink">Add <strong>adu1–adu16</strong> to fill the album for this visit.</p>
              <label className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-rose px-4 text-sm font-bold hover:bg-cream focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-wine">
                Choose photos
                <input className="sr-only" type="file" accept="image/*" multiple onChange={addPhotos} />
              </label>
              {uploadNote && <p className="basis-full text-sm" role="status">{uploadNote}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {photos.map((name, index) => <button key={name} type="button" aria-label={`View ${name}, photo ${index + 1} of ${photos.length}`} onClick={() => setPhoto(index)} className="overflow-hidden rounded-xl border border-rose bg-paper p-2 text-left hover:border-wine">
                <span className="block aspect-square overflow-hidden rounded-md bg-[#eedbd3]"><Photo key={uploads[name] ?? name} name={name} source={uploads[name]} /></span>
                <span className="flex justify-between gap-2 px-1 py-2 text-sm font-semibold"><span>{two(index + 1)}</span><span>{name}</span></span>
              </button>)}
            </div>
          </>}
          {view === 'audio' && (
            <div className="mx-auto max-w-[540px] overflow-hidden rounded-xl border border-rose bg-cream text-center">
              <div className="grid h-36 place-items-center border-b border-rose bg-[#eddfc0]"><VoiceArt className="w-[min(85%,260px)]" /></div>
              <div className="p-4 sm:p-6">
                <p className="text-sm font-bold uppercase tracking-[.13em]">Press play, baby</p>
                <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">Happy anniversary, aduuu&lt;3</h2>
                <audio key={voiceSource} ref={voice} src={voiceSource} controls preload="metadata" aria-label="Personal anniversary voice note"
                  onPlay={pauseForVoice} onPause={resumeAfterVoice} onEnded={resumeAfterVoice} onError={() => { setVoiceError(true); resumeAfterVoice() }}
                  className={`mx-auto mt-4 h-14 w-full max-w-[420px] ${voiceError ? 'hidden' : 'block'}`} />
                {voiceError && <div className="mt-4">
                  <p role="status" className="text-sm text-ink">The voice note isn’t available yet.</p>
                  <label className="mt-2 inline-flex min-h-11 cursor-pointer items-center rounded-full border border-wine px-4 text-sm font-bold hover:bg-paper focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-wine">
                    Choose a recording to preview
                    <input className="sr-only" type="file" accept="audio/*,.m4a,.mp3" onChange={addVoice} />
                  </label>
                  <p className="mt-1 text-sm text-ink">Only for this visit.</p>
                </div>}
              </div>
            </div>
          )}
          {view === 'letter' && <div className="mx-auto max-w-[680px]">
            {!opened ? (
              <div className="rounded-xl border border-rose bg-[#eedbd3] px-5 pt-5 pb-8 text-center">
                <ChapterArt chapter="letter" className="mx-auto h-auto max-w-full" />
                <p className="font-display text-2xl italic">To my sweet Aditi</p>
                <button ref={sealButton} type="button" onClick={() => toggleLetter(true)} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-wine px-6 text-sm font-bold text-paper hover:bg-ink">Break the seal <Icon name="heart" className="size-4" /></button>
              </div>
            ) : (
              <article className="rounded-xl border border-rose bg-[#fcf4e8] px-6 py-8 shadow-[0_8px_24px_#6b303711] sm:px-12 sm:py-10">
                <h2 tabIndex={-1} ref={letterTitle} className="mb-5 font-display text-3xl font-semibold italic focus:outline-none sm:text-4xl">My dearest aduuu&lt;3,</h2>
                <div className="space-y-4 text-base leading-8 text-ink whitespace-pre-line">
                  {(letter ?? []).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
                <p className="mt-6 font-display text-2xl italic">Always yours, <Icon name="heart" className="ml-1 inline size-5 fill-wine" /></p>
                <button type="button" onClick={() => toggleLetter(false)} className="mt-4 min-h-11 rounded-full text-sm font-bold underline underline-offset-4">Fold the letter back up</button>
              </article>
            )}
          </div>}
        </main>
      )}

      <footer className="border-t border-rose/65 bg-[#f8efe8]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-4 px-5 py-2 sm:px-10 lg:px-14">
          <p className="flex items-center gap-2 py-2 text-sm font-medium"><Icon name="heart" className="size-4" /> Made with love, for my aduuu.</p>
          <button type="button" onClick={() => setPalette(true)} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline" aria-label="See the anniversary color palette"><span aria-hidden="true" className="flex gap-1"><span className="size-2.5 rounded-full bg-wine" /><span className="size-2.5 rounded-full bg-rose" /><span className="size-2.5 rounded-full border border-rose bg-cream" /><span className="size-2.5 rounded-full border border-rose bg-paper" /></span> Our palette</button>
        </div>
      </footer>

      <aside aria-label="Background music" className="sticky bottom-0 z-10 border-t border-rose bg-paper pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_#6b303712]">
        <div className="mx-auto flex min-h-[64px] max-w-[1152px] items-center gap-3 px-4 py-2 sm:px-8">
          <div aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eedbd3]"><Icon name="music" className="size-4" /></div>
          <div className="min-w-0 grow text-sm leading-snug" aria-live="polite">
            <p className="font-bold">Background music</p>
            <p className="truncate text-ink">{musicStatus === 'playing' ? tracks[track] : musicStatus === 'quiet' ? 'Paused for the voice note' : musicStatus === 'unavailable' ? 'Song files not added yet' : musicStatus === 'blocked' ? 'Tap to play' : 'Six songs for us'}</p>
          </div>
          <button type="button" aria-label="Background music" aria-pressed={musicOn && (musicStatus === 'playing' || musicStatus === 'quiet')} onClick={toggleMusic} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-wine px-3 text-sm font-bold hover:bg-cream"><Icon name={musicStatus === 'playing' || musicStatus === 'quiet' ? 'mute' : 'music'} className="size-4" />{musicStatus === 'playing' || musicStatus === 'quiet' ? 'Mute' : 'Play'}</button>
          {musicStatus === 'playing' && <button type="button" aria-label="Next background song" onClick={() => { void playMusic((trackIndex.current + 1) % tracks.length) }} className="grid size-11 shrink-0 place-items-center rounded-full border border-rose hover:bg-cream"><Icon name="next" className="size-4" /></button>}
        </div>
      </aside>

      {photo !== null && <Modal title={`Photo ${photo + 1} / ${photos.length}`} onClose={() => setPhoto(null)} onKey={stepPhoto}>
        <div className="grid h-[min(56dvh,480px)] place-items-center overflow-hidden rounded-lg bg-[#eedbd3]"><Photo key={`${photos[photo]}-${uploads[photos[photo]] ?? ''}`} name={photos[photo]} source={uploads[photos[photo]]} /></div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button type="button" aria-label="Previous photo" onClick={() => stepPhoto(-1)} className="grid size-11 place-items-center rounded-full border border-rose hover:bg-cream"><Icon name="back" /></button>
          <p className="text-sm font-semibold" aria-live="polite">{photos[photo]}</p>
          <button type="button" aria-label="Next photo" onClick={() => stepPhoto(1)} className="grid size-11 place-items-center rounded-full border border-rose hover:bg-cream"><Icon name="arrow" /></button>
        </div>
      </Modal>}
      {palette && <Modal title="Our anniversary palette" onClose={() => setPalette(false)}>
        <img src={`${import.meta.env.BASE_URL}assets/01b8b2a5361c351b.png`} width="736" height="831" alt="The inspiration palette: burgundy, dusty rose, cream, and ivory over floral lace." className="mx-auto h-auto max-h-[68dvh] w-auto max-w-full rounded-lg object-contain" />
      </Modal>}
    </div>
  )
}

export default App
