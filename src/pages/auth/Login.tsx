import { useState } from "react"
import { Link } from "react-router-dom"
import { Eye, EyeOff, Lock, Mail } from "lucide-react"
import { FcGoogle } from "react-icons/fc"
import { Button, Checkbox, Input } from "@/components/ui"

export function Login() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink-900">Welcome back</h1>
      <p className="mt-2 text-sm text-ink-500">Log in to continue your learning journey.</p>

      <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input label="Email Address" type="email" placeholder="you@example.com" icon={<Mail size={16} />} required />
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          icon={<Lock size={16} />}
          required
          trailing={
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="text-ink-400 hover:text-ink-600">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        <div className="flex items-center justify-between">
          <Checkbox id="remember" label="Remember me" />
          <Link to="/forgot-password" className="text-sm font-semibold text-brand-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth size="lg">Log In</Button>

        <div className="flex items-center gap-3 py-1">
          <span className="h-px flex-1 bg-ink-300/30" />
          <span className="text-xs text-ink-400">or continue with</span>
          <span className="h-px flex-1 bg-ink-300/30" />
        </div>

        <Button type="button" variant="secondary" fullWidth size="lg" icon={<FcGoogle size={17} />}>
          Continue with Google
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-500">
        Don't have an account?{" "}
        <Link to="/signup" className="font-semibold text-brand-600 hover:underline">Sign up</Link>
      </p>
    </div>
  )
}
