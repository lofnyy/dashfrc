import { supabase } from './supabase'

// User API calls
export const userAPI = {
  register: async (username, email, password) => {
    // Check if user exists
    const { data: existing } = await supabase
      .from('users')
      .select('*')
      .or(`username.eq.${username},email.eq.${email}`)
      .single()

    if (existing) {
      throw new Error('Bu kullanıcı adı veya email zaten kullanılıyor')
    }

    // Create user
    const { data, error } = await supabase
      .from('users')
      .insert([{ username, email, password }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  login: async (username, password) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single()

    if (error || !data) {
      throw new Error('Kullanıcı bulunamadı')
    }

    if (data.password !== password) {
      throw new Error('Şifre yanlış')
    }

    const { password: _, ...userWithoutPassword } = data
    return userWithoutPassword
  },

  getAll: async () => {
    const { data, error } = await supabase
      .from('users')
      .select('id, username, email, password, created_at')
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return data || []
  }
}

// Team API calls
export const teamAPI = {
  create: async (name, number, description, createdBy) => {
    // Check if team number exists
    const { data: existing } = await supabase
      .from('teams')
      .select('*')
      .eq('number', number)
      .single()

    if (existing) {
      throw new Error('Bu takım numarası zaten kullanılıyor')
    }

    // Create team
    const { data: team, error: teamError } = await supabase
      .from('teams')
      .insert([{ name, number, description: description || '', created_by: createdBy }])
      .select()
      .single()

    if (teamError) throw new Error(teamError.message)

    // Add creator as member
    const { error: memberError } = await supabase
      .from('team_members')
      .insert([{ team_id: team.id, user_id: createdBy }])

    if (memberError) throw new Error(memberError.message)

    // Get members
    const { data: members } = await supabase
      .from('team_members')
      .select('user_id')
      .eq('team_id', team.id)

    return {
      ...team,
      createdBy: team.created_by,
      createdAt: team.created_at,
      members: members?.map(m => m.user_id) || []
    }
  },

  getAll: async () => {
    const { data: teams, error } = await supabase
      .from('teams')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)

    // Get members for each team
    const teamsWithMembers = await Promise.all(
      (teams || []).map(async (team) => {
        const { data: members } = await supabase
          .from('team_members')
          .select('user_id')
          .eq('team_id', team.id)

        return {
          ...team,
          createdBy: team.created_by,
          createdAt: team.created_at,
          members: members?.map(m => m.user_id) || []
        }
      })
    )

    return teamsWithMembers
  },

  join: async (teamId, userId) => {
    // Check if already member
    const { data: existing } = await supabase
      .from('team_members')
      .select('*')
      .eq('team_id', teamId)
      .eq('user_id', userId)
      .single()

    if (existing) {
      throw new Error('Zaten bu takımın üyesisiniz')
    }

    const { error } = await supabase
      .from('team_members')
      .insert([{ team_id: teamId, user_id: userId }])

    if (error) throw new Error(error.message)
    return { message: 'Takıma katıldınız' }
  },

  leave: async (teamId, userId) => {
    // Check if owner
    const { data: team } = await supabase
      .from('teams')
      .select('created_by')
      .eq('id', teamId)
      .single()

    if (team?.created_by === userId) {
      throw new Error('Takım kurucusu takımdan ayrılamaz')
    }

    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('team_id', teamId)
      .eq('user_id', userId)

    if (error) throw new Error(error.message)
    return { message: 'Takımdan ayrıldınız' }
  },

  removeMember: async (teamId, memberId, ownerId) => {
    // Check if requester is owner
    const { data: team } = await supabase
      .from('teams')
      .select('created_by')
      .eq('id', teamId)
      .single()

    if (!team) {
      throw new Error('Takım bulunamadı')
    }

    if (team.created_by !== ownerId) {
      throw new Error('Sadece takım kurucusu üyeleri atabilir')
    }

    if (team.created_by === memberId) {
      throw new Error('Takım kurucusu atamazsınız')
    }

    // Remove member
    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('team_id', teamId)
      .eq('user_id', memberId)

    if (error) throw new Error(error.message)
    return { message: 'Üye takımdan atıldı' }
  },

  delete: async (teamId, userId) => {
    // Check if owner
    const { data: team } = await supabase
      .from('teams')
      .select('created_by')
      .eq('id', teamId)
      .single()

    if (!team) {
      throw new Error('Takım bulunamadı')
    }

    if (team.created_by !== userId) {
      throw new Error('Sadece takım kurucusu takımı silebilir')
    }

    // Delete team (cascade will delete members, tasks, posts)
    const { error } = await supabase
      .from('teams')
      .delete()
      .eq('id', teamId)

    if (error) throw new Error(error.message)
    return { message: 'Takım başarıyla silindi' }
  },

  // Join request functions
  requestJoin: async (teamId, userId) => {
    // Check if already member
    const { data: existing } = await supabase
      .from('team_members')
      .select('*')
      .eq('team_id', teamId)
      .eq('user_id', userId)
      .single()

    if (existing) {
      throw new Error('Zaten bu takımın üyesisiniz')
    }

    // Delete any old requests (approved, rejected, or pending)
    await supabase
      .from('join_requests')
      .delete()
      .eq('team_id', teamId)
      .eq('user_id', userId)

    // Create new request
    const { error } = await supabase
      .from('join_requests')
      .insert([{ team_id: teamId, user_id: userId }])

    if (error) throw new Error(error.message)
    return { message: 'Katılma isteği gönderildi' }
  },

  // Check if user has pending request for team
  hasPendingRequest: async (teamId, userId) => {
    const { data, error } = await supabase
      .from('join_requests')
      .select('id')
      .eq('team_id', teamId)
      .eq('user_id', userId)
      .eq('status', 'pending')
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('Error checking request:', error)
      return false
    }

    return !!data
  },

  // Cancel join request
  cancelJoinRequest: async (teamId, userId) => {
    const { error } = await supabase
      .from('join_requests')
      .delete()
      .eq('team_id', teamId)
      .eq('user_id', userId)
      .eq('status', 'pending')

    if (error) throw new Error(error.message)
    return { message: 'İstek geri çekildi' }
  },

  getJoinRequests: async (teamId) => {
    const { data, error } = await supabase
      .from('join_requests')
      .select(`
        *,
        user:user_id(id, username, email)
      `)
      .eq('team_id', teamId)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return data || []
  },

  approveJoinRequest: async (requestId, teamId, userId) => {
    // Check if owner
    const { data: team } = await supabase
      .from('teams')
      .select('created_by')
      .eq('id', teamId)
      .single()

    if (team?.created_by !== userId) {
      throw new Error('Sadece takım kurucusu katılma isteklerini onaylayabilir')
    }

    // Get request
    const { data: request } = await supabase
      .from('join_requests')
      .select('user_id')
      .eq('id', requestId)
      .single()

    if (!request) throw new Error('İstek bulunamadı')

    // Add user to team
    const { error: memberError } = await supabase
      .from('team_members')
      .insert([{ team_id: teamId, user_id: request.user_id }])

    if (memberError) throw new Error(memberError.message)

    // Update request status
    const { error: updateError } = await supabase
      .from('join_requests')
      .update({
        status: 'approved',
        reviewed_at: new Date().toISOString(),
        reviewed_by: userId
      })
      .eq('id', requestId)

    if (updateError) throw new Error(updateError.message)
    return { message: 'Katılma isteği onaylandı' }
  },

  rejectJoinRequest: async (requestId, teamId, userId) => {
    // Check if owner
    const { data: team } = await supabase
      .from('teams')
      .select('created_by')
      .eq('id', teamId)
      .single()

    if (team?.created_by !== userId) {
      throw new Error('Sadece takım kurucusu katılma isteklerini reddedebilir')
    }

    // Update request status
    const { error } = await supabase
      .from('join_requests')
      .update({
        status: 'rejected',
        reviewed_at: new Date().toISOString(),
        reviewed_by: userId
      })
      .eq('id', requestId)

    if (error) throw new Error(error.message)
    return { message: 'Katılma isteği reddedildi' }
  },

  cancelJoinRequest: async (teamId, userId) => {
    const { error } = await supabase
      .from('join_requests')
      .delete()
      .eq('team_id', teamId)
      .eq('user_id', userId)
      .eq('status', 'pending')

    if (error) throw new Error(error.message)
    return { message: 'Katılma isteği iptal edildi' }
  }
}

// Task API calls
export const taskAPI = {
  getAll: async (teamId) => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('team_id', teamId)
      .order('date', { ascending: true })

    if (error) throw new Error(error.message)
    
    return (data || []).map(task => ({
      ...task,
      teamId: task.team_id,
      createdBy: task.created_by,
      createdAt: task.created_at,
      completed: task.completed ? 1 : 0
    }))
  },

  create: async (teamId, title, date, createdBy) => {
    const { data, error } = await supabase
      .from('tasks')
      .insert([{ team_id: teamId, title, date, created_by: createdBy }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    
    return {
      ...data,
      teamId: data.team_id,
      createdBy: data.created_by,
      createdAt: data.created_at,
      completed: data.completed ? 1 : 0
    }
  },

  toggle: async (taskId) => {
    // Get current state
    const { data: task } = await supabase
      .from('tasks')
      .select('completed')
      .eq('id', taskId)
      .single()

    if (!task) throw new Error('Görev bulunamadı')

    // Toggle
    const { error } = await supabase
      .from('tasks')
      .update({ completed: !task.completed })
      .eq('id', taskId)

    if (error) throw new Error(error.message)
    return { message: 'Görev güncellendi', completed: !task.completed }
  },

  delete: async (taskId) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId)

    if (error) throw new Error(error.message)
    return { message: 'Görev silindi' }
  }
}

// Post API calls
export const postAPI = {
  getAll: async (teamId) => {
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*')
      .eq('team_id', teamId)
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)

    // Get likes for each post
    const postsWithLikes = await Promise.all(
      (posts || []).map(async (post) => {
        const { data: likes } = await supabase
          .from('post_likes')
          .select('user_id')
          .eq('post_id', post.id)

        return {
          ...post,
          teamId: post.team_id,
          createdBy: post.created_by,
          createdAt: post.created_at,
          likes: likes?.map(l => l.user_id) || []
        }
      })
    )

    return postsWithLikes
  },

  create: async (teamId, content, createdBy) => {
    const { data, error } = await supabase
      .from('posts')
      .insert([{ team_id: teamId, content, created_by: createdBy }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    
    return {
      ...data,
      teamId: data.team_id,
      createdBy: data.created_by,
      createdAt: data.created_at,
      likes: []
    }
  },

  like: async (postId, userId) => {
    // Check if already liked
    const { data: existing } = await supabase
      .from('post_likes')
      .select('*')
      .eq('post_id', postId)
      .eq('user_id', userId)
      .single()

    if (existing) {
      // Unlike
      const { error } = await supabase
        .from('post_likes')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', userId)

      if (error) throw new Error(error.message)
      return { message: 'Beğeni kaldırıldı', liked: false }
    } else {
      // Like
      const { error } = await supabase
        .from('post_likes')
        .insert([{ post_id: postId, user_id: userId }])

      if (error) throw new Error(error.message)
      return { message: 'Beğenildi', liked: true }
    }
  },

  delete: async (postId, userId) => {
    // Check if owner
    const { data: post } = await supabase
      .from('posts')
      .select('created_by')
      .eq('id', postId)
      .single()

    if (!post) throw new Error('Gönderi bulunamadı')

    if (post.created_by !== userId) {
      throw new Error('Sadece kendi gönderilerinizi silebilirsiniz')
    }

    // Delete post (cascade will delete likes)
    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', postId)

    if (error) throw new Error(error.message)
    return { message: 'Gönderi silindi' }
  }
}

// Tutorial API calls
export const tutorialAPI = {
  // Get all tutorials (filtered by type and status)
  getAll: async (type = 'general', teamId = null) => {
    let query = supabase
      .from('tutorials')
      .select(`
        *,
        creator:created_by(id, username),
        approver:approved_by(id, username),
        likes:tutorial_likes(user_id),
        comments:tutorial_comments(count)
      `)
      .eq('type', type)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })

    if (type === 'team' && teamId) {
      query = query.eq('team_id', teamId)
    }

    const { data, error } = await query

    if (error) throw new Error(error.message)
    return data || []
  },

  // Get pending tutorials (for approval)
  getPending: async (userId, teamId = null) => {
    // Check if user is admin
    const { data: isAdmin } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userId)
      .single()

    let query = supabase
      .from('tutorials')
      .select(`
        *,
        creator:created_by(id, username)
      `)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })

    if (isAdmin) {
      // Admin can see all pending general tutorials
      query = query.eq('type', 'general')
    } else if (teamId) {
      // Team owner can see pending team tutorials
      const { data: team } = await supabase
        .from('teams')
        .select('created_by')
        .eq('id', teamId)
        .single()

      if (team?.created_by !== userId) {
        // Not team owner, return empty
        return []
      }

      query = query.eq('type', 'team').eq('team_id', teamId)
    } else {
      return []
    }

    const { data, error } = await query
    if (error) throw new Error(error.message)
    return data || []
  },

  // Create tutorial
  create: async (title, content, type, teamId, createdBy, categories = []) => {
    const { data: tutorial, error } = await supabase
      .from('tutorials')
      .insert([{
        title,
        content,
        type,
        team_id: type === 'team' ? teamId : null,
        created_by: createdBy,
        status: type === 'team' ? 'approved' : 'pending' // Team tutorials auto-approved, general needs admin approval
      }])
      .select()
      .single()

    if (error) throw new Error(error.message)

    // Add categories
    if (categories.length > 0) {
      const relations = categories.map(catId => ({
        tutorial_id: tutorial.id,
        category_id: catId
      }))

      await supabase
        .from('tutorial_category_relations')
        .insert(relations)
    }

    return tutorial
  },

  // Approve tutorial
  approve: async (tutorialId, userId) => {
    const { data: tutorial } = await supabase
      .from('tutorials')
      .select('type, team_id')
      .eq('id', tutorialId)
      .single()

    if (!tutorial) throw new Error('Eğitim bulunamadı')

    // Check permissions
    if (tutorial.type === 'general') {
      const { data: isAdmin } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', userId)
        .single()

      if (!isAdmin) throw new Error('Sadece adminler genel eğitimleri onaylayabilir')
    } else if (tutorial.type === 'team') {
      const { data: team } = await supabase
        .from('teams')
        .select('created_by')
        .eq('id', tutorial.team_id)
        .single()

      if (team?.created_by !== userId) {
        throw new Error('Sadece takım kurucusu takım eğitimlerini onaylayabilir')
      }
    }

    const { error } = await supabase
      .from('tutorials')
      .update({
        status: 'approved',
        approved_by: userId,
        approved_at: new Date().toISOString()
      })
      .eq('id', tutorialId)

    if (error) throw new Error(error.message)
    return { message: 'Eğitim onaylandı' }
  },

  // Reject tutorial
  reject: async (tutorialId, userId) => {
    const { data: tutorial } = await supabase
      .from('tutorials')
      .select('type, team_id')
      .eq('id', tutorialId)
      .single()

    if (!tutorial) throw new Error('Eğitim bulunamadı')

    // Check permissions (same as approve)
    if (tutorial.type === 'general') {
      const { data: isAdmin } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', userId)
        .single()

      if (!isAdmin) throw new Error('Sadece adminler genel eğitimleri reddedebilir')
    } else if (tutorial.type === 'team') {
      const { data: team } = await supabase
        .from('teams')
        .select('created_by')
        .eq('id', tutorial.team_id)
        .single()

      if (team?.created_by !== userId) {
        throw new Error('Sadece takım kurucusu takım eğitimlerini reddedebilir')
      }
    }

    const { error } = await supabase
      .from('tutorials')
      .update({ status: 'rejected' })
      .eq('id', tutorialId)

    if (error) throw new Error(error.message)
    return { message: 'Eğitim reddedildi' }
  },

  // Like tutorial
  like: async (tutorialId, userId) => {
    const { data: existing } = await supabase
      .from('tutorial_likes')
      .select('*')
      .eq('tutorial_id', tutorialId)
      .eq('user_id', userId)
      .single()

    if (existing) {
      const { error } = await supabase
        .from('tutorial_likes')
        .delete()
        .eq('tutorial_id', tutorialId)
        .eq('user_id', userId)

      if (error) throw new Error(error.message)
      return { message: 'Beğeni kaldırıldı', liked: false }
    } else {
      const { error } = await supabase
        .from('tutorial_likes')
        .insert([{ tutorial_id: tutorialId, user_id: userId }])

      if (error) throw new Error(error.message)
      return { message: 'Beğenildi', liked: true }
    }
  },

  // Add comment
  addComment: async (tutorialId, userId, content) => {
    const { data, error } = await supabase
      .from('tutorial_comments')
      .insert([{ tutorial_id: tutorialId, user_id: userId, content }])
      .select(`
        *,
        user:user_id(id, username)
      `)
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  // Get comments
  getComments: async (tutorialId) => {
    const { data, error } = await supabase
      .from('tutorial_comments')
      .select(`
        *,
        user:user_id(id, username)
      `)
      .eq('tutorial_id', tutorialId)
      .order('created_at', { ascending: true })

    if (error) throw new Error(error.message)
    return data || []
  },

  // Get categories
  getCategories: async () => {
    const { data, error } = await supabase
      .from('tutorial_categories')
      .select('*')
      .order('name', { ascending: true })

    if (error) throw new Error(error.message)
    return data || []
  },

  // Delete tutorial
  delete: async (tutorialId, userId) => {
    const { data: tutorial } = await supabase
      .from('tutorials')
      .select('created_by')
      .eq('id', tutorialId)
      .single()

    if (!tutorial) throw new Error('Eğitim bulunamadı')

    if (tutorial.created_by !== userId) {
      throw new Error('Sadece kendi eğitimlerinizi silebilirsiniz')
    }

    const { error } = await supabase
      .from('tutorials')
      .delete()
      .eq('id', tutorialId)

    if (error) throw new Error(error.message)
    return { message: 'Eğitim silindi' }
  },

  // Update tutorial content
  updateContent: async (tutorialId, content, userId) => {
    const { data: tutorial } = await supabase
      .from('tutorials')
      .select('created_by')
      .eq('id', tutorialId)
      .single()

    if (!tutorial) throw new Error('Eğitim bulunamadı')

    if (tutorial.created_by !== userId) {
      throw new Error('Sadece kendi eğitimlerinizi düzenleyebilirsiniz')
    }

    const { error } = await supabase
      .from('tutorials')
      .update({ 
        content,
        updated_at: new Date().toISOString()
      })
      .eq('id', tutorialId)

    if (error) throw new Error(error.message)
    return { message: 'Eğitim güncellendi' }
  }
}

// Admin API calls
export const adminAPI = {
  // Check if user is admin
  isAdmin: async (userId) => {
    const { data } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userId)
      .single()

    return !!data
  },

  // Make user admin
  makeAdmin: async (userId, grantedBy) => {
    const { error } = await supabase
      .from('admin_users')
      .insert([{ user_id: userId, granted_by: grantedBy }])

    if (error) throw new Error(error.message)
    return { message: 'Kullanıcı admin yapıldı' }
  }
}

// AI Conversation API calls
export const aiConversationAPI = {
  // Get all conversations for a user
  getAll: async (userId) => {
    const { data, error } = await supabase
      .from('ai_conversations')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })

    if (error) throw new Error(error.message)
    return data || []
  },

  // Create new conversation
  create: async (userId, title) => {
    const { data, error } = await supabase
      .from('ai_conversations')
      .insert([{ user_id: userId, title }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  // Update conversation title and timestamp
  update: async (conversationId, title) => {
    const { error } = await supabase
      .from('ai_conversations')
      .update({ 
        title,
        updated_at: new Date().toISOString()
      })
      .eq('id', conversationId)

    if (error) throw new Error(error.message)
    return { message: 'Konuşma güncellendi' }
  },

  // Delete conversation
  delete: async (conversationId) => {
    const { error } = await supabase
      .from('ai_conversations')
      .delete()
      .eq('id', conversationId)

    if (error) throw new Error(error.message)
    return { message: 'Konuşma silindi' }
  },

  // Get messages for a conversation
  getMessages: async (conversationId) => {
    const { data, error } = await supabase
      .from('ai_messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })

    if (error) throw new Error(error.message)
    return data || []
  },

  // Add message to conversation
  addMessage: async (conversationId, role, content) => {
    const { data, error } = await supabase
      .from('ai_messages')
      .insert([{ conversation_id: conversationId, role, content }])
      .select()
      .single()

    if (error) throw new Error(error.message)

    // Update conversation timestamp
    await supabase
      .from('ai_conversations')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', conversationId)

    return data
  }
}

// User Profile API calls
export const userProfileAPI = {
  // Get user profile
  get: async (userId) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  // Update user profile
  update: async (userId, profileData) => {
    const { error } = await supabase
      .from('user_profiles')
      .update({
        ...profileData,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)

    if (error) throw new Error(error.message)
    return { message: 'Profil güncellendi' }
  },

  // Get user statistics
  getStats: async (userId) => {
    const { data, error } = await supabase
      .from('user_statistics')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  // Update user statistics
  updateStats: async (userId, stats) => {
    const { error } = await supabase
      .from('user_statistics')
      .update({
        ...stats,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)

    if (error) throw new Error(error.message)
    return { message: 'İstatistikler güncellendi' }
  },

  // Increment AI message count
  incrementAIMessages: async (userId) => {
    const { data, error } = await supabase.rpc('increment_ai_messages', {
      p_user_id: userId
    })

    if (error) {
      // Fallback: manual increment
      const stats = await userProfileAPI.getStats(userId)
      await userProfileAPI.updateStats(userId, {
        ai_messages_sent: (stats.ai_messages_sent || 0) + 1,
        last_active_at: new Date().toISOString()
      })
    }
    return data
  }
}

// Team Landing Page API calls
export const teamLandingPageAPI = {
  // Get landing page for team
  get: async (teamId) => {
    const { data, error } = await supabase
      .from('team_landing_pages')
      .select('*')
      .eq('team_id', teamId)
      .single()

    if (error && error.code !== 'PGRST116') {
      throw new Error(error.message)
    }
    return data
  },

  // Create or update landing page
  upsert: async (teamId, content) => {
    const { data, error } = await supabase
      .from('team_landing_pages')
      .upsert({
        team_id: teamId,
        html_content: content.html,
        css_content: content.css,
        js_content: content.js,
        is_active: content.isActive,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'team_id'
      })

    if (error) throw new Error(error.message)
    return { message: 'Landing page kaydedildi' }
  },

  // Toggle active status
  toggleActive: async (teamId, isActive) => {
    const { error } = await supabase
      .from('team_landing_pages')
      .update({ is_active: isActive })
      .eq('team_id', teamId)

    if (error) throw new Error(error.message)
    return { message: 'Durum güncellendi' }
  }
}

// Task Management API
export const taskManagementAPI = {
  // Columns
  getColumns: async (teamId) => {
    const { data, error } = await supabase
      .from('task_columns')
      .select('*')
      .eq('team_id', teamId)
      .order('position')

    if (error) throw new Error(error.message)
    return data || []
  },

  createColumn: async (teamId, title, color) => {
    // Get max position
    const { data: columns } = await supabase
      .from('task_columns')
      .select('position')
      .eq('team_id', teamId)
      .order('position', { ascending: false })
      .limit(1)

    const position = columns && columns.length > 0 ? columns[0].position + 1 : 0

    const { data, error } = await supabase
      .from('task_columns')
      .insert([{ team_id: teamId, title, color, position }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  updateColumn: async (columnId, updates) => {
    const { error } = await supabase
      .from('task_columns')
      .update(updates)
      .eq('id', columnId)

    if (error) throw new Error(error.message)
    return { message: 'Kolon güncellendi' }
  },

  deleteColumn: async (columnId) => {
    const { error } = await supabase
      .from('task_columns')
      .delete()
      .eq('id', columnId)

    if (error) throw new Error(error.message)
    return { message: 'Kolon silindi' }
  },

  // Cards
  getCards: async (teamId) => {
    const { data, error } = await supabase
      .from('task_cards')
      .select(`
        *,
        task_card_labels (
          label_id,
          task_labels (*)
        )
      `)
      .eq('team_id', teamId)
      .order('position')

    if (error) throw new Error(error.message)
    return data || []
  },

  createCard: async (columnId, teamId, title, description, assignedTo, createdBy) => {
    // Get max position in column
    const { data: cards } = await supabase
      .from('task_cards')
      .select('position')
      .eq('column_id', columnId)
      .order('position', { ascending: false })
      .limit(1)

    const position = cards && cards.length > 0 ? cards[0].position + 1 : 0

    const { data, error } = await supabase
      .from('task_cards')
      .insert([{
        column_id: columnId,
        team_id: teamId,
        title,
        description,
        assigned_to: assignedTo,
        created_by: createdBy,
        position
      }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  updateCard: async (cardId, updates) => {
    const { error } = await supabase
      .from('task_cards')
      .update(updates)
      .eq('id', cardId)

    if (error) throw new Error(error.message)
    return { message: 'Kart güncellendi' }
  },

  deleteCard: async (cardId) => {
    const { error } = await supabase
      .from('task_cards')
      .delete()
      .eq('id', cardId)

    if (error) throw new Error(error.message)
    return { message: 'Kart silindi' }
  },

  moveCard: async (cardId, newColumnId, newPosition) => {
    const { error } = await supabase
      .from('task_cards')
      .update({ column_id: newColumnId, position: newPosition })
      .eq('id', cardId)

    if (error) throw new Error(error.message)
    return { message: 'Kart taşındı' }
  },

  // Labels
  getLabels: async (teamId) => {
    const { data, error } = await supabase
      .from('task_labels')
      .select('*')
      .eq('team_id', teamId)

    if (error) throw new Error(error.message)
    return data || []
  },

  createLabel: async (teamId, name, color) => {
    const { data, error } = await supabase
      .from('task_labels')
      .insert([{ team_id: teamId, name, color }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  addLabelToCard: async (cardId, labelId) => {
    const { error } = await supabase
      .from('task_card_labels')
      .insert([{ card_id: cardId, label_id: labelId }])

    if (error) throw new Error(error.message)
    return { message: 'Etiket eklendi' }
  },

  removeLabelFromCard: async (cardId, labelId) => {
    const { error } = await supabase
      .from('task_card_labels')
      .delete()
      .eq('card_id', cardId)
      .eq('label_id', labelId)

    if (error) throw new Error(error.message)
    return { message: 'Etiket kaldırıldı' }
  }
}

// Roles and Permissions API
export const rolesAPI = {
  getRoles: async (teamId) => {
    const { data, error } = await supabase
      .from('team_roles')
      .select(`
        *,
        role_permissions (*)
      `)
      .eq('team_id', teamId)
      .order('created_at')

    if (error) throw new Error(error.message)
    return data || []
  },

  createRole: async (teamId, name, color, description) => {
    const { data, error } = await supabase
      .from('team_roles')
      .insert([{ team_id: teamId, name, color, description }])
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  updateRole: async (roleId, updates) => {
    const { error } = await supabase
      .from('team_roles')
      .update(updates)
      .eq('id', roleId)

    if (error) throw new Error(error.message)
    return { message: 'Rol güncellendi' }
  },

  deleteRole: async (roleId) => {
    const { error } = await supabase
      .from('team_roles')
      .delete()
      .eq('id', roleId)

    if (error) throw new Error(error.message)
    return { message: 'Rol silindi' }
  },

  setPermission: async (roleId, permissionKey, permissionValue) => {
    const { data: existing } = await supabase
      .from('role_permissions')
      .select('id')
      .eq('role_id', roleId)
      .eq('permission_key', permissionKey)
      .single()

    if (existing) {
      const { error } = await supabase
        .from('role_permissions')
        .update({ permission_value: permissionValue })
        .eq('id', existing.id)

      if (error) throw new Error(error.message)
    } else {
      const { error } = await supabase
        .from('role_permissions')
        .insert([{ role_id: roleId, permission_key: permissionKey, permission_value: permissionValue }])

      if (error) throw new Error(error.message)
    }

    return { message: 'Yetki güncellendi' }
  },

  getUserRoles: async (userId, teamId) => {
    const { data, error } = await supabase
      .from('user_team_roles')
      .select(`
        *,
        team_roles (*)
      `)
      .eq('user_id', userId)
      .eq('team_id', teamId)

    if (error) throw new Error(error.message)
    return data || []
  },

  assignRole: async (userId, teamId, roleId) => {
    const { error } = await supabase
      .from('user_team_roles')
      .insert([{ user_id: userId, team_id: teamId, role_id: roleId }])

    if (error) throw new Error(error.message)
    return { message: 'Rol atandı' }
  },

  removeRole: async (userId, teamId, roleId) => {
    const { error } = await supabase
      .from('user_team_roles')
      .delete()
      .eq('user_id', userId)
      .eq('team_id', teamId)
      .eq('role_id', roleId)

    if (error) throw new Error(error.message)
    return { message: 'Rol kaldırıldı' }
  },

  getTeamRoleAssignments: async (teamId) => {
    const { data, error } = await supabase
      .from('user_team_roles')
      .select(`
        *,
        team_roles (*)
      `)
      .eq('team_id', teamId)

    if (error) throw new Error(error.message)
    return data || []
  }
}
