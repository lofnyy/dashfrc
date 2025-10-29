import { useState, useEffect } from 'react'
import { rolesAPI } from './api'

export function usePermissions(currentUser, team) {
  const [permissions, setPermissions] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!currentUser || !team) {
      setLoading(false)
      return
    }

    loadPermissions()
  }, [currentUser?.id, team?.id])

  const loadPermissions = async () => {
    try {
      setLoading(true)
      
      // Takım kurucusu tüm yetkilere sahip
      if (team.createdBy === currentUser.id) {
        setPermissions({
          manage_team: true,
          manage_members: true,
          manage_tasks: true,
          manage_posts: true,
          view_tasks: true,
          create_posts: true
        })
        setLoading(false)
        return
      }

      // Kullanıcının rollerini al
      const userRoles = await rolesAPI.getUserRoles(currentUser.id, team.id)
      
      // Tüm yetkileri birleştir
      const allPermissions = {}
      
      userRoles.forEach(userRole => {
        const role = userRole.team_roles
        if (role && role.role_permissions) {
          role.role_permissions.forEach(perm => {
            if (perm.permission_value) {
              allPermissions[perm.permission_key] = true
            }
          })
        }
      })

      setPermissions(allPermissions)
    } catch (error) {
      console.error('Yetkiler yüklenemedi:', error)
      setPermissions({})
    } finally {
      setLoading(false)
    }
  }

  const hasPermission = (permissionKey) => {
    // Takım kurucusu her zaman tüm yetkilere sahip
    if (team?.createdBy === currentUser?.id) {
      return true
    }
    
    return permissions[permissionKey] === true
  }

  const hasAnyPermission = (permissionKeys) => {
    return permissionKeys.some(key => hasPermission(key))
  }

  const hasAllPermissions = (permissionKeys) => {
    return permissionKeys.every(key => hasPermission(key))
  }

  return {
    permissions,
    loading,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isOwner: team?.createdBy === currentUser?.id
  }
}
