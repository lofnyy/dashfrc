import { useState, useEffect } from 'react'
import { teamRolesAPI } from './api'

export function useTeamRole(currentUser, team) {
  const [role, setRole] = useState('member')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!currentUser || !team) {
      setLoading(false)
      return
    }

    loadRole()
  }, [currentUser?.id, team?.id])

  const loadRole = async () => {
    try {
      setLoading(true)
      
      // Takım kurucusu otomatik kaptan
      if (team.createdBy === currentUser.id) {
        setRole('captain')
        setLoading(false)
        return
      }

      // Kullanıcının rolünü al
      const userRole = await teamRolesAPI.getUserRole(currentUser.id, team.id)
      setRole(userRole)
    } catch (error) {
      console.error('Rol yüklenemedi:', error)
      setRole('member')
    } finally {
      setLoading(false)
    }
  }

  const isCaptain = role === 'captain'
  const isMentor = role === 'mentor'
  const isMember = role === 'member'
  
  // Yetkiler
  const canManageTeam = isCaptain // Sadece kaptan takım ayarlarını yönetebilir
  const canManageMembers = isCaptain || isMentor // Kaptan ve mentor üyeleri yönetebilir
  const canManageTasks = isCaptain || isMentor // Kaptan ve mentor görevleri yönetebilir
  const canEditLandingPage = isCaptain // Sadece kaptan karşılama sayfasını düzenleyebilir

  return {
    role,
    loading,
    isCaptain,
    isMentor,
    isMember,
    canManageTeam,
    canManageMembers,
    canManageTasks,
    canEditLandingPage
  }
}
