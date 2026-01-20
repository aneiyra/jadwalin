import { PropsWithChildren, ReactNode } from 'react'
import { User } from '@/types'

export default function AuthenticatedLayout({
    user,
    header,
    children
}: PropsWithChildren<{ user: User; header?: ReactNode }>) {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
            
            {/* Top Navigation */}
            <nav className="border-b bg-white dark:bg-gray-800 dark:border-gray-700">
                <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
                    <div className="text-lg font-bold dark:text-gray-200">
                        My App
                    </div>

                    <div className="text-sm dark:text-gray-300">
                        {user.name}
                    </div>
                </div>
            </nav>

            {/* Optional Page Header */}
            {header && (
                <header className="bg-white shadow dark:bg-gray-800">
                    <div className="mx-auto max-w-7xl px-4 py-6">
                        {header}
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main className="mx-auto max-w-7xl p-4">
                {children}
            </main>

            {/* Simple Footer */}
            <footer className="mt-10 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()} My App – All rights reserved.
            </footer>
        </div>
    )
}
