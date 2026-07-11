import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Download, Edit2, MoreVertical, Plus, Search, Trash2, UserX } from "lucide-react"
import { users as allUsers } from "@/data"
import { Avatar, Badge, Button, Input, Modal, Select } from "@/components/ui"
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown"
import { formatDate } from "@/utils/format"
import { useDisclosure } from "@/hooks/useDisclosure"

const statusTone = { Active: "green", Inactive: "gray", Suspended: "red" } as const

export function AdminUserListing() {
  const [users, setUsers] = useState(allUsers)
  const [query, setQuery] = useState("")
  const [role, setRole] = useState("all")
  const { isOpen, open, close } = useDisclosure(false)
  const [pendingId, setPendingId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesQuery = u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase())
      const matchesRole = role === "all" || u.role === role
      return matchesQuery && matchesRole
    })
  }, [users, query, role])

  function confirmDelete(id: string) {
    setPendingId(id)
    open()
  }

  function handleDelete() {
    setUsers((prev) => prev.filter((u) => u.id !== pendingId))
    close()
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900">Users</h1>
          <p className="text-sm text-ink-500">{filtered.length} total users</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={<Download size={16} />}>Export</Button>
          <Button icon={<Plus size={16} />}>Add User</Button>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email" icon={<Search size={16} />} />
        </div>
        <Select value={role} onChange={(e) => setRole(e.target.value)} className="sm:w-48">
          <option value="all">All Roles</option>
          <option value="Student">Student</option>
          <option value="Instructor">Instructor</option>
          <option value="Admin">Admin</option>
        </Select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-ink-300/20 bg-white">
        <table className="w-full min-w-[920px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-300/15 text-xs uppercase tracking-wide text-ink-400">
              <th className="px-5 py-3.5 font-semibold">User</th>
              <th className="px-5 py-3.5 font-semibold">Mobile</th>
              <th className="px-5 py-3.5 font-semibold">Role</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold">Joined</th>
              <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-300/10">
            {filtered.map((user) => (
              <tr key={user.id} className="hover:bg-surface-alt/60">
                <td className="px-5 py-3.5">
                  <Link to={`/admin/users/${user.id}`} className="flex items-center gap-3">
                    <Avatar src={user.avatar} alt={user.name} size="sm" />
                    <div>
                      <p className="font-semibold text-ink-900">{user.name}</p>
                      <p className="text-xs text-ink-500">{user.email}</p>
                    </div>
                  </Link>
                </td>
                <td className="px-5 py-3.5 text-ink-600">{user.mobile}</td>
                <td className="px-5 py-3.5 text-ink-600">{user.role}</td>
                <td className="px-5 py-3.5"><Badge tone={statusTone[user.status]}>{user.status}</Badge></td>
                <td className="px-5 py-3.5 text-ink-600">{formatDate(user.joinDate)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end">
                    <Dropdown trigger={<button className="rounded-lg p-1.5 text-ink-500 hover:bg-surface-alt"><MoreVertical size={16} /></button>}>
                      <Link to={`/admin/users/${user.id}`}><DropdownItem><Edit2 size={14} /> View Profile</DropdownItem></Link>
                      <DropdownItem><UserX size={14} /> Suspend</DropdownItem>
                      <DropdownItem danger onClick={() => confirmDelete(user.id)}><Trash2 size={14} /> Delete</DropdownItem>
                    </Dropdown>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isOpen} onClose={close} title="Remove this user?" size="sm">
        <p className="text-sm text-ink-600">This will permanently delete the user's account and enrollment history. This action cannot be undone.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete User</Button>
        </div>
      </Modal>
    </div>
  )
}
