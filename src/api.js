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
      .select('id, username, email, created_at')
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
