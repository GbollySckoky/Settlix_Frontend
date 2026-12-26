import { useState } from "react"

const useRoleBased = () => {
    const [activeRole, setActiveRole] = useState<string | undefined>()

    const canAccess = (role: string | undefined) => {
        setActiveRole(role)
    }
  return {activeRole, canAccess }
}

export default useRoleBased
