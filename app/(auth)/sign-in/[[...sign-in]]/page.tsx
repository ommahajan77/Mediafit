import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 0%, #1C2016 0%, #111013 55%), #111013',
      }}
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#C4F042]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#7F77DD]/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C4F042]/5 blur-3xl" />

      {/* grid pattern, more visible */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#EDEAE3 1px, transparent 1px), linear-gradient(90deg, #EDEAE3 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* fade grid toward edges so it doesn't look tiled/flat */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 45%, transparent 30%, #111013 90%)',
        }}
      />

      {/* viewfinder corner brackets, same motif as the rest of the app */}
      <div className="pointer-events-none absolute left-8 top-8 h-8 w-8 border-l-2 border-t-2 border-[#C4F042]/40" />
      <div className="pointer-events-none absolute right-8 top-8 h-8 w-8 border-r-2 border-t-2 border-[#C4F042]/40" />
      <div className="pointer-events-none absolute bottom-8 left-8 h-8 w-8 border-b-2 border-l-2 border-[#C4F042]/40" />
      <div className="pointer-events-none absolute bottom-8 right-8 h-8 w-8 border-b-2 border-r-2 border-[#C4F042]/40" />

      <div className="relative">
        <SignIn />
      </div>
    </div>
  )
}