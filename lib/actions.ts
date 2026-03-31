'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'
import { Card, ConditionType, UserProfile, UpdateProfileInput } from '@/lib/types'
import { v4 as uuidv4 } from 'uuid'

export async function getAllCards(): Promise<Card[]> {
  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('cards')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching cards:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getAllCards:', error)
    return []
  }
}

export async function getUserCards(): Promise<Card[]> {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      throw new Error('Usuario no autenticado')
    }

    const { data, error } = await supabase
      .from('cards')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching user cards:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getUserCards:', error)
    return []
  }
}

interface CreateCardInput {
  name: string
  set: string
  condition: ConditionType
  price: number
  description: string
  imageUrls: string[]
}

export async function createCard(input: CreateCardInput): Promise<Card | { error: string }> {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Usuario no autenticado' }
    }

    const newCard: Omit<Card, 'id' | 'created_at' | 'updated_at'> = {
      user_id: user.id,
      name: input.name,
      set: input.set,
      condition: input.condition,
      price: input.price,
      description: input.description,
      images: input.imageUrls,
    }

    const { data, error } = await supabase
      .from('cards')
      .insert([newCard])
      .select()
      .single()

    if (error) {
      console.error('Error creating card:', error)
      return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/dashboard')

    return data
  } catch (error) {
    console.error('Error in createCard:', error)
    return { error: 'Error al crear la carta' }
  }
}

export async function uploadCardImage(
  file: File,
  _cardId?: string
): Promise<{ url: string } | { error: string }> {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Usuario no autenticado' }
    }

    const fileName = `${user.id}/${uuidv4()}-${file.name}`

    const { error: uploadError } = await supabase.storage
      .from('card-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError) {
      console.error('Error uploading file:', uploadError)
      return { error: uploadError.message }
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('card-images').getPublicUrl(fileName)

    return { url: publicUrl }
  } catch (error) {
    console.error('Error in uploadCardImage:', error)
    return { error: 'Error al subir la imagen' }
  }
}

export async function deleteCard(cardId: string): Promise<{ success: boolean } | { error: string }> {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Usuario no autenticado' }
    }

    // Verify ownership
    const { data: card, error: fetchError } = await supabase
      .from('cards')
      .select('user_id')
      .eq('id', cardId)
      .single()

    if (fetchError || !card || card.user_id !== user.id) {
      return { error: 'No tienes permiso para eliminar esta carta' }
    }

    const { error: deleteError } = await supabase
      .from('cards')
      .delete()
      .eq('id', cardId)

    if (deleteError) {
      return { error: deleteError.message }
    }

    revalidatePath('/')
    revalidatePath('/dashboard')

    return { success: true }
  } catch (error) {
    console.error('Error in deleteCard:', error)
    return { error: 'Error al eliminar la carta' }
  }
}

// User Profiles

export async function getUserProfile(username: string): Promise<UserProfile | null> {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('username', username)
      .single()

    if (error) {
      console.error('Error fetching profile:', error)
      return null
    }

    return data as UserProfile
  } catch (error) {
    console.error('Error in getUserProfile:', error)
    return null
  }
}

export async function getOrCreateUserProfile(): Promise<UserProfile | { error: string }> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Unauthorized' }
    }

    // Try to get existing profile
    const { data: existingProfile } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (existingProfile) {
      return existingProfile as UserProfile
    }

    // Create new profile with username derived from email
    const baseUsername = user.email?.split('@')[0] || `user-${user.id.slice(0, 8)}`
    let username = baseUsername
    let suffix = 1

    // Check if username exists and generate unique one if needed
    while (true) {
      const { data: checkUsername } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('username', username)
        .single()

      if (!checkUsername) break
      username = `${baseUsername}-${suffix}`
      suffix++
    }

    const { data: newProfile, error: createError } = await supabase
      .from('user_profiles')
      .insert({
        user_id: user.id,
        username,
        display_name: user.user_metadata?.full_name || user.email,
      })
      .select()
      .single()

    if (createError) {
      console.error('Error creating profile:', createError)
      return { error: createError.message }
    }

    return newProfile as UserProfile
  } catch (error) {
    console.error('Error in getOrCreateUserProfile:', error)
    return { error: 'Error creating or fetching profile' }
  }
}

export async function updateUserProfile(
  input: UpdateProfileInput
): Promise<UserProfile | { error: string }> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Unauthorized' }
    }

    const { data, error } = await supabase
      .from('user_profiles')
      .update(input)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating profile:', error)
      return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/users')

    return data as UserProfile
  } catch (error) {
    console.error('Error in updateUserProfile:', error)
    return { error: 'Error updating profile' }
  }
}

export async function updateProfileImage(
  file: File
): Promise<{ url: string } | { error: string }> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Unauthorized' }
    }

    const fileName = `${user.id}/profile-${Date.now()}-${file.name}`

    const { error: uploadError } = await supabase.storage
      .from('profile-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError) {
      console.error('Error uploading file:', uploadError)
      return { error: uploadError.message }
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('profile-images').getPublicUrl(fileName)

    // Update profile with new image URL
    await supabase
      .from('user_profiles')
      .update({ profile_image_url: publicUrl })
      .eq('user_id', user.id)

    revalidatePath('/')

    return { url: publicUrl }
  } catch (error) {
    console.error('Error in updateProfileImage:', error)
    return { error: 'Error uploading image' }
  }
}

// User Likes

export async function toggleUserLike(likedUserId: string): Promise<{ liked: boolean } | { error: string }> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'Unauthorized' }
    }

    if (user.id === likedUserId) {
      return { error: 'No puedes darte like a ti mismo' }
    }

    // Check if like already exists
    const { data: existingLike } = await supabase
      .from('user_likes')
      .select('id')
      .eq('liker_user_id', user.id)
      .eq('liked_user_id', likedUserId)
      .single()

    if (existingLike) {
      // Remove like
      const { error: deleteError } = await supabase
        .from('user_likes')
        .delete()
        .eq('id', existingLike.id)

      if (deleteError) {
        return { error: deleteError.message }
      }

      revalidatePath('/')
      return { liked: false }
    } else {
      // Add like
      const { error: insertError } = await supabase
        .from('user_likes')
        .insert({
          liker_user_id: user.id,
          liked_user_id: likedUserId,
        })

      if (insertError) {
        return { error: insertError.message }
      }

      revalidatePath('/')
      return { liked: true }
    }
  } catch (error) {
    console.error('Error in toggleUserLike:', error)
    return { error: 'Error toggling like' }
  }
}

export async function getUserLikers(userId: string): Promise<UserProfile[]> {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('user_likes')
      .select('liker_user_id')
      .eq('liked_user_id', userId)

    if (error) {
      console.error('Error fetching likers:', error)
      return []
    }

    if (!data || data.length === 0) {
      return []
    }

    const likerIds = data.map((like) => like.liker_user_id)

    const { data: profiles, error: profilesError } = await supabase
      .from('user_profiles')
      .select('*')
      .in('user_id', likerIds)

    if (profilesError) {
      console.error('Error fetching liker profiles:', profilesError)
      return []
    }

    return (profiles || []) as UserProfile[]
  } catch (error) {
    console.error('Error in getUserLikers:', error)
    return []
  }
}

export async function checkIfUserLiked(likedUserId: string): Promise<boolean> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return false
    }

    const { data } = await supabase
      .from('user_likes')
      .select('id')
      .eq('liker_user_id', user.id)
      .eq('liked_user_id', likedUserId)
      .single()

    return !!data
  } catch (error) {
    console.error('Error in checkIfUserLiked:', error)
    return false
  }
}
