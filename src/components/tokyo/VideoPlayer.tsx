'use client'

import { useRef, useState } from 'react'
import { trackLpEvent, type LpEvent } from '@/lib/analytics'
import type { Video } from '@/lib/faise-tokyo'
import { useZhText } from '@/lib/zh/context'

// 動画プレーヤー。自動再生はせず、押すまで動画を読み込まない。初期状態は消音で、音量は標準の操作部で変えられる。
// 動画が未設定のときは、呼び出し側で何も表示しない（空のプレーヤーを出さない）
export default function VideoPlayer({ video, event, className = '' }: { video: Video; event: LpEvent; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const tx = useZhText()
  const [started, setStarted] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        muted
        playsInline
        preload="none"
        controls={started}
        aria-label={video.label}
        onPlay={() => {
          if (!started) trackLpEvent(event, { item_id: video.label })
          setStarted(true)
        }}
        className="h-full w-full object-cover"
      >
        {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
      </video>
      {!started && (
        <button type="button" onClick={() => ref.current?.play()} className="absolute inset-0 flex items-end p-6 text-left text-[18px] font-medium text-white">
          <span className="bg-ink px-5 py-3">{tx('Play: ', '播放：')}{video.label}</span>
        </button>
      )}
    </div>
  )
}
