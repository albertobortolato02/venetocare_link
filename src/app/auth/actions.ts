'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/')
}

export async function signup(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const name = formData.get('name') as string
    const surname = formData.get('surname') as string

    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                first_name: name,
                last_name: surname,
                role: 'family', // Default role
            },
        },
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/')
}

export async function signupCaregiver(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const name = formData.get('name') as string
    const surname = formData.get('surname') as string
    const phone = formData.get('phone') as string
    const role = formData.get('role') as string
    const experience = formData.get('experience') as string
    const location = formData.get('location') as string
    const gender = formData.get('gender') as string
    const age = formData.get('age') as string
    const skills = formData.getAll('skills') as string[]

    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                first_name: name,
                last_name: surname,
                phone: phone,
                role: 'caregiver',
                caregiver_role: role,
                experience: experience,
                location: location,
                gender: gender,
                age: age,
                skills: skills
            },
        },
    })

    if (error) {
        return { error: error.message }
    }

    // No manual insert needed - handled by Supabase Trigger

    revalidatePath('/', 'layout')
    redirect('/')
}

export async function logout() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/', 'layout')
    redirect('/login')
}

export async function upgradeToPremium() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: "Utente non autenticato" }
    }

    const { error } = await supabase.auth.updateUser({
        data: { subscription_status: 'active' }
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/', 'layout')
    return { success: true }
}
