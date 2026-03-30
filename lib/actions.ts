'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'
import { Card, ConditionType } from '@/lib/types'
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
