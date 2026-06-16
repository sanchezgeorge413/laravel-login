import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-gradient-to-br from-slate-950 via-blue-900 to-indigo-950">

            {/* Panel Izquierdo */}
            <div className="hidden lg:flex flex-col justify-center px-16 text-white relative overflow-hidden">

                <div className="absolute inset-0 bg-black/20"></div>

                <div className="relative z-10">
                    <Link href={home()}>
                        <h1 className="text-5xl font-bold mb-10 tracking-wider">
                            
                        </h1>
                    </Link>

                    <h2 className="text-4xl font-bold leading-tight mb-6">
                        Sistema Inteligente de Gestión Empresarial
                    </h2>

                    <p className="text-slate-300 text-lg mb-10 max-w-xl">
                        Gestiona usuarios, inventarios y procesos desde una
                        plataforma moderna, segura y eficiente.
                    </p>

                    <div className="space-y-4">
                        <div className="flex gap-3 items-center">
                            <span className="text-green-400">✓</span>
                            <span>Administración centralizada</span>
                        </div>

                        <div className="flex gap-3 items-center">
                            <span className="text-green-400">✓</span>
                            <span>Acceso seguro</span>
                        </div>

                        <div className="flex gap-3 items-center">
                            <span className="text-green-400">✓</span>
                            <span>Diseño moderno y responsivo</span>
                        </div>

                        <div className="flex gap-3 items-center">
                            <span className="text-green-400">✓</span>
                            <span>Optimizado para cualquier dispositivo</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Panel Derecho */}
            <div className="flex items-center justify-center p-8">

                <div
                    className="
                    w-full
                    max-w-md
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/10
                    backdrop-blur-xl
                    shadow-2xl
                    p-8
                "
                >
                    <div className="mb-8 text-center">

                        <Link
                            href={home()}
                            className="lg:hidden block mb-6"
                        >
                            <h1 className="text-3xl font-bold text-white">
                                BISNET
                            </h1>
                        </Link>

                        <h2 className="text-3xl font-bold text-white">
                            {title}
                        </h2>

                        <p className="mt-2 text-slate-300">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>

            </div>
        </div>
    );
}