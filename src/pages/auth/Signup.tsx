import { useState } from "react"
import { Link } from "react-router-dom"
import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react"
import { Button, Checkbox, Input } from "@/components/ui"

export function Signup() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink-900">Create your account</h1>
      <p className="mt-2 text-sm text-ink-500">Start learning with over 300 hands-on courses.</p>

      <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input label="Full Name" placeholder="Jane Cooper" icon={<User size={16} />} required />
        <Input label="Email Address" type="email" placeholder="you@example.com" icon={<Mail size={16} />} required />
        <Input label="Mobile Number" type="tel" placeholder="+1 (555) 000-0000" icon={<Phone size={16} />} required />
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Create a password"
          icon={<Lock size={16} />}
          required
          trailing={
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="text-ink-400 hover:text-ink-600">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />
        <Input label="Confirm Password" type={showPassword ? "text" : "password"} placeholder="Re-enter your password" icon={<Lock size={16} />} required />

        <Checkbox
          id="terms"
          required
          label={
            <span>
              I agree to the <a href="#" className="font-semibold text-brand-600 hover:underline">Terms & Conditions</a> and{" "}
              <a href="#" className="font-semibold text-brand-600 hover:underline">Privacy Policy</a>
            </span>
          }
        />

        <Button type="submit" fullWidth size="lg">Create Account</Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">Log in</Link>
      </p>
    </div>
  )
}
