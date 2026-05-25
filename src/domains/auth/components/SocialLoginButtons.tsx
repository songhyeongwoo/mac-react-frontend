import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'

export function SocialLoginButtons() {
  const navigate = useNavigate()

  return (
    <div className="space-y-3">
      <button
        className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-border py-3 text-sm font-black text-slate-700 transition hover:border-slate-300 hover:bg-surface"
        onClick={() => navigate(ROUTES.dashboard)}
        type="button"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-black text-[#4285F4]">G</span>
        Continue with Google
      </button>
      <button
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#FEE500] py-3 text-sm font-black text-[#191919] transition hover:bg-[#F4DC00]"
        onClick={() => navigate(ROUTES.dashboard)}
        type="button"
      >
        <span className="text-sm font-black">K</span>
        Continue with Kakao
      </button>
    </div>
  )
}
