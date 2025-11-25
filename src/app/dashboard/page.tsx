import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { logout } from "../auth/actions"
import { CaregiverDashboard } from "@/components/dashboard/caregiver-dashboard"
import { FamilyDashboard } from "@/components/dashboard/family-dashboard"

export default async function DashboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const isCaregiver = user.user_metadata.role === 'caregiver'

    return (
        <div className="min-h-screen bg-background">
            <div className="border-b">
                <div className="container flex h-16 items-center justify-between py-4">
                    <div className="font-semibold text-lg">
                        {isCaregiver ? 'Portale Caregiver' : 'Area Famiglia'}
                    </div>
                    <form action={logout}>
                        <Button variant="ghost" size="sm">
                            <LogOut className="mr-2 h-4 w-4" />
                            Esci
                        </Button>
                    </form>
                </div>
            </div>

            {isCaregiver ? (
                <CaregiverDashboard user={user} />
            ) : (
                <FamilyDashboard user={user} />
            )}
        </div>
    )
}
