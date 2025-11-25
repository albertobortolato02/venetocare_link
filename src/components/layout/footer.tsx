import Link from "next/link"
import { HeartHandshake } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container py-10 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <HeartHandshake className="h-6 w-6 text-primary" />
                            <span className="text-xl font-bold text-primary">VenetoCare Link</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Connecting families with verified caregivers. Your digital care manager.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Platform</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/search" className="hover:text-primary">Find a Caregiver</Link></li>
                            <li><Link href="/#pricing" className="hover:text-primary">Pricing</Link></li>
                            <li><Link href="/companies" className="hover:text-primary">For Companies</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/careers" className="hover:text-primary">Careers</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-10 pt-8 border-t text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} VenetoCare Link. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
