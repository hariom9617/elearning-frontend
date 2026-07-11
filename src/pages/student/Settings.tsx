import { Camera } from "lucide-react"
import { currentUser } from "@/data"
import { Avatar, Button, Input } from "@/components/ui"

export function Settings() {
  return (
    <div className="max-w-2xl">
      <h2 className="mb-1 text-lg font-bold text-ink-900">Account Settings</h2>
      <p className="mb-6 text-sm text-ink-500">Update your personal information and preferences.</p>

      <div className="rounded-2xl border border-ink-300/20 bg-white p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="relative">
            <Avatar src={currentUser.avatar} alt={currentUser.name} size="xl" />
            <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white ring-2 ring-white">
              <Camera size={13} />
            </button>
          </div>
          <div>
            <p className="font-bold text-ink-900">{currentUser.name}</p>
            <p className="text-sm text-ink-500">{currentUser.email}</p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Full Name" defaultValue={currentUser.name} />
            <Input label="Email Address" type="email" defaultValue={currentUser.email} />
          </div>
          <Input label="Mobile Number" type="tel" defaultValue={currentUser.mobile} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="New Password" type="password" placeholder="Leave blank to keep current" />
            <Input label="Confirm New Password" type="password" placeholder="Leave blank to keep current" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary">Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
