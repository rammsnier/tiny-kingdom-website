import { useTexts } from '../i18n'

/** An illustration of the mixed reality idea: the real island model above a drawn living room table. */
export function RoomScene() {
  const { t } = useTexts()
  return (
    <div className="room">
      <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path fill="#fbe9cf" d="M0 0h800v440H0z" />
        <path fill="#e2b98c" d="M0 330h800v110H0z" />
        <path fill="#d3a676" d="M0 330h800v7H0z" />
        <g>
          <path fill="#fff" d="M70 40h170v150H70z" />
          <path fill="#a9dcf5" d="M80 50h70v130H80zm80 0h70v130h-70z" />
          <path fill="#fff" opacity=".7" d="M88 128c12-16 30-14 36 0 12-4 22 4 22 14H84c-2-6 0-12 4-14z" />
        </g>
        <path fill="#5fb7ae" d="M560 214c0-22 14-34 34-34h166c22 0 34 12 34 34v116H560z" />
        <path fill="#4ba299" d="M536 262c0-16 34-16 34 0v40h210v-40c0-16 20-16 20-4v92H536z" />
        <path fill="#ffc861" d="M596 250l44-10 12 44-44 12z" />
        <path fill="#8a5a34" d="M40 330h46l-8 66H48z" />
        <path fill="#4f9d4b" d="M62 332c-30-24-34-62-26-84 14 12 24 34 26 58 2-34 12-62 32-78 6 34-4 76-32 104z" />
        <ellipse cx="400" cy="404" rx="236" ry="20" fill="#b98a5c" />
        <path fill="#9a6a3f" d="M196 362h408v20H196z" />
        <path fill="#b57f4d" d="M184 350h432a8 8 0 0 1 0 16H184a8 8 0 0 1 0-16z" />
        <path fill="#83562f" d="M226 382h18l-6 44h-10zm330 0h18l-2 44h-10z" />
        <ellipse cx="400" cy="354" rx="150" ry="7" fill="#7c5230" opacity=".5" />
      </svg>
      <img src="/images/ingame/island-early.webp" width="1100" height="529" alt={t.features.mr.alt} loading="lazy" />
    </div>
  )
}
