import { Navbar1 } from "@/components/ui/navbar-1"

const Demo = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-900">
            <Navbar1/>
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-4xl font-bold text-white mb-4">Portfolio Content</h1>
                <p className="text-white/80">This is where your portfolio content would go</p>
            </div>
        </div>
    )
}

export {Demo}