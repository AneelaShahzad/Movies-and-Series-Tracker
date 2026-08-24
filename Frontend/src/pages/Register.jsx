import { Link } from 'react-router-dom'
import { useState } from 'react'

function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function handle_click(e) {
    console.log("submitted!")
    e.preventDefault()
    console.log("form submitted")

    const submit_func = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/auth/register/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: name,
              email: email,
              password: password
            })
          }
        )

        if (!response.ok) {
          console.log("Server returned an error:", response.status)
          return
        }

        const data = await response.json()
      } catch (error) {
        console.log("Couldn't connect to network!", error)
      }
    }

    submit_func()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4 sm:px-6 py-8 sm:py-12">

      <div className="w-full max-w-[400px] bg-surface border border-white/10 rounded-sm overflow-hidden">

        {/* Head */}
        <div className="px-5 sm:px-8 pt-7 sm:pt-8 pb-5 text-center">

          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-amber">
            Reel · New member
          </span>

          <h2 className="font-display uppercase tracking-wide text-xl sm:text-2xl text-cream mt-2">
            Create your account
          </h2>

          <p className="text-stone text-sm mt-2">
            Takes about thirty seconds.
          </p>

        </div>

        {/* Perforated divider */}
        <div className="relative border-t border-dashed border-white/15 mx-0">
          <span className="absolute -top-[9px] -left-[9px] w-[18px] h-[18px] rounded-full bg-bg" />
          <span className="absolute -top-[9px] -right-[9px] w-[18px] h-[18px] rounded-full bg-bg" />
        </div>

        {/* Form */}
        <form className="px-5 sm:px-8 pt-6 pb-7 sm:pb-8" onSubmit={handle_click}>

          <div className="mb-4 text-left">
            <label className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2">
              Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter..."
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber transition-colors"
            />
          </div>

          <div className="mb-4 text-left">
            <label className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber transition-colors"
            />
          </div>

          <div className="mb-6 text-left">
            <label className="block font-mono text-[11px] uppercase tracking-[0.1em] text-stone mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="At least 8 characters"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#241F1A] border border-white/10 text-cream text-sm
                         rounded-sm px-3.5 py-3 outline-none focus:border-amber transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber text-[#181310] font-display uppercase tracking-wide
                       text-[13px] font-medium py-3.5 rounded-sm hover:bg-[#f0af52] transition-colors"
          >
            Create account
          </button>

          <p className="text-center text-stone text-[13px] mt-5">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-amber border-b border-amber/40 hover:border-amber"
            >
              Log in
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Register