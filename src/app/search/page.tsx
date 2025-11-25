'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { User, MapPin, Briefcase, Star, Clock, Loader2, Lock } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { upgradeToPremium } from "../auth/actions"
import { useRouter } from "next/navigation"

// Define Caregiver Type
type Caregiver = {
    id: string
    first_name: string
    last_name: string
    role: string
    location: string
    experience: number
    skills: string[]
    gender: string
    age: number
    hourly_rate: number
    rating?: number // Optional, not in DB yet
}

export default function SearchPage() {
    const supabase = createClient()
    const router = useRouter()

    // Data State
    const [caregivers, setCaregivers] = useState<Caregiver[]>([])
    const [loading, setLoading] = useState(true)
    const [isPremium, setIsPremium] = useState(false)
    const [isUpgrading, setIsUpgrading] = useState(false)

    // Filter States
    const [locationFilter, setLocationFilter] = useState("")
    const [roleFilter, setRoleFilter] = useState("")
    const [genderFilter, setGenderFilter] = useState("")
    const [minAge, setMinAge] = useState("")
    const [maxAge, setMaxAge] = useState("")
    const [selectedSkills, setSelectedSkills] = useState<string[]>([])

    // Fetch Data & User Status
    useEffect(() => {
        async function fetchData() {
            setLoading(true)

            // Check User Status
            const { data: { user } } = await supabase.auth.getUser()
            if (user?.user_metadata?.subscription_status === 'active') {
                setIsPremium(true)
            }

            let query = supabase
                .from('caregivers')
                .select('*')

            // Apply Filters
            if (locationFilter) {
                query = query.ilike('location', `%${locationFilter}%`)
            }
            if (roleFilter) {
                query = query.eq('role', roleFilter)
            }
            if (genderFilter) {
                query = query.eq('gender', genderFilter)
            }
            if (minAge) {
                query = query.gte('age', parseInt(minAge))
            }
            if (maxAge) {
                query = query.lte('age', parseInt(maxAge))
            }
            if (selectedSkills.length > 0) {
                query = query.contains('skills', selectedSkills)
            }

            const { data, error } = await query

            if (error) {
                console.error('Error fetching caregivers:', error)
            } else {
                setCaregivers(data || [])
            }
            setLoading(false)
        }

        // Debounce fetch
        const timeoutId = setTimeout(() => {
            fetchData()
        }, 500)

        return () => clearTimeout(timeoutId)
    }, [locationFilter, roleFilter, genderFilter, minAge, maxAge, selectedSkills])

    // Handlers
    const handleSkillChange = (skill: string) => {
        setSelectedSkills(prev =>
            prev.includes(skill)
                ? prev.filter(s => s !== skill)
                : [...prev, skill]
        )
    }

    const resetFilters = () => {
        setLocationFilter("")
        setRoleFilter("")
        setGenderFilter("")
        setMinAge("")
        setMaxAge("")
        setSelectedSkills([])
    }

    const handleUpgrade = async () => {
        setIsUpgrading(true)
        await upgradeToPremium()
        setIsPremium(true)
        setIsUpgrading(false)
        router.refresh()
    }

    return (
        <div className="container py-10">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-72 space-y-6">
                    <div className="bg-slate-50 p-6 rounded-lg border">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-lg">Filtri Ricerca</h3>
                            <button onClick={resetFilters} className="text-xs text-primary hover:underline">
                                Resetta
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Location */}
                            <div className="space-y-2">
                                <Label>Località</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Es. Padova..."
                                        className="pl-9"
                                        value={locationFilter}
                                        onChange={(e) => setLocationFilter(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Role */}
                            <div className="space-y-2">
                                <Label>Ruolo</Label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={roleFilter}
                                    onChange={(e) => setRoleFilter(e.target.value)}
                                >
                                    <option value="">Tutti</option>
                                    <option value="oss">OSS</option>
                                    <option value="badante">Badante Convivente</option>
                                    <option value="infermiere">Infermiera/e</option>
                                    <option value="colf">Colf</option>
                                </select>
                            </div>

                            {/* Gender */}
                            <div className="space-y-2">
                                <Label>Sesso</Label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    value={genderFilter}
                                    onChange={(e) => setGenderFilter(e.target.value)}
                                >
                                    <option value="">Indifferente</option>
                                    <option value="F">Donna</option>
                                    <option value="M">Uomo</option>
                                </select>
                            </div>

                            {/* Age Range */}
                            <div className="space-y-2">
                                <Label>Età</Label>
                                <div className="flex gap-2">
                                    <Input
                                        type="number"
                                        placeholder="Min"
                                        value={minAge}
                                        onChange={(e) => setMinAge(e.target.value)}
                                    />
                                    <Input
                                        type="number"
                                        placeholder="Max"
                                        value={maxAge}
                                        onChange={(e) => setMaxAge(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="space-y-2">
                                <Label>Competenze</Label>
                                <div className="space-y-2">
                                    {["alzheimer", "mobility", "meds", "cooking"].map((skill) => (
                                        <div key={skill} className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                id={`skill-${skill}`}
                                                className="rounded border-gray-300 text-primary focus:ring-primary"
                                                checked={selectedSkills.includes(skill)}
                                                onChange={() => handleSkillChange(skill)}
                                            />
                                            <label htmlFor={`skill-${skill}`} className="text-sm cursor-pointer select-none capitalize">
                                                {skill}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Results Grid */}
                <div className="flex-1 relative">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold">Caregiver Disponibili</h1>
                        <span className="text-muted-foreground">
                            {caregivers.length} risultati trovati
                        </span>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : caregivers.length === 0 ? (
                        <div className="text-center py-20 bg-slate-50 rounded-lg border border-dashed">
                            <p className="text-muted-foreground text-lg">Nessun caregiver trovato con questi filtri.</p>
                            <Button variant="link" onClick={resetFilters}>Resetta filtri</Button>
                        </div>
                    ) : (
                        <div className={`grid gap-6 relative ${!isPremium ? 'select-none' : ''}`}>
                            {/* Premium Lock Overlay */}
                            {!isPremium && (
                                <div className="absolute inset-0 z-10 backdrop-blur-[6px] bg-white/30 flex flex-col items-center justify-center rounded-lg border border-white/20 shadow-sm">
                                    <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-md border border-slate-100">
                                        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                                            <Lock className="w-8 h-8" />
                                        </div>
                                        <h2 className="text-2xl font-bold mb-2">Risultati Riservati</h2>
                                        <p className="text-muted-foreground mb-6">
                                            Per visualizzare i profili completi e contattare i caregiver, attiva il piano Famiglia.
                                        </p>
                                        <Button size="lg" className="w-full text-lg font-bold" onClick={handleUpgrade} disabled={isUpgrading}>
                                            {isUpgrading ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Attivazione...
                                                </>
                                            ) : (
                                                "Sblocca Risultati - Inizia Ora"
                                            )}
                                        </Button>
                                        <p className="text-xs text-muted-foreground mt-4">
                                            Disdici quando vuoi. Nessun vincolo.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {caregivers.map((caregiver) => (
                                <Card key={caregiver.id} className="flex flex-col md:flex-row overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="w-full md:w-48 bg-slate-100 flex items-center justify-center h-48 md:h-auto border-r border-slate-100">
                                        <User className="h-16 w-16 text-slate-300" />
                                    </div>
                                    <div className="flex-1 p-6 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="text-xl font-bold">{caregiver.first_name} {caregiver.last_name}</h3>
                                                        <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-muted-foreground">
                                                            {caregiver.age} anni
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center text-primary font-medium mt-1 capitalize">
                                                        <Briefcase className="w-4 h-4 mr-1" />
                                                        {caregiver.role}
                                                    </div>
                                                </div>
                                                {caregiver.rating && (
                                                    <div className="flex items-center bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-sm font-bold border border-yellow-100">
                                                        <Star className="w-4 h-4 mr-1 fill-yellow-500 text-yellow-500" />
                                                        {caregiver.rating}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex items-center text-muted-foreground text-sm mb-4 gap-4">
                                                <span className="flex items-center">
                                                    <MapPin className="w-4 h-4 mr-1" />
                                                    {caregiver.location}
                                                </span>
                                                <span className="flex items-center">
                                                    <Clock className="w-4 h-4 mr-1" />
                                                    {caregiver.experience} anni esperienza
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {caregiver.skills?.map((skill) => (
                                                    <span key={skill} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-0.5 rounded-full font-medium border border-blue-100 capitalize">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex gap-4 mt-4 md:mt-0 pt-4 border-t md:border-t-0 md:pt-0">
                                            <Button className="flex-1 md:flex-none" disabled={!isPremium}>Contatta</Button>
                                            <Button variant="outline" className="flex-1 md:flex-none" disabled={!isPremium}>Visualizza Profilo</Button>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
