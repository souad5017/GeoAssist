import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const isClient = user?.role === "client";

    const menuItems = isClient ? [
        { label: "Dashboard", path: "/client" },
        { label: "Mes sites", path: "/client/sites" },
        { label: "Interventions", path: "/client/interventions" },
        { label: "Signaler une panne", path: "/client/signaler" },
    ] : [
        { label: "Dashboard", path: "/technicien" },
        { label: "Interventions proches", path: "/technicien/proches" },
        { label: "Mes missions", path: "/technicien/missions" },
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-[#FAF8F3] md:flex">

            {/* Sidebar */}
            <aside className="w-full bg-[#FFF1DC] p-6 md:min-h-screen md:w-64">

                <h1 className="mb-2 text-2xl font-bold text-[#E85D3F]">
                    GeoAssist
                </h1>

                <p className="mb-8 text-sm text-gray-500">
                    {isClient ? "Espace Client" : "Espace Technicien"}
                </p>

                <nav className="space-y-2">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/client" || item.path === "/technicien"}
                            className={({ isActive }) =>
                                `block rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                                    ? "bg-[#E85D3F] text-white"
                                    : "text-gray-700 hover:bg-[#FFE0B5]"
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

            </aside>

            {/* Main Content */}
            <div className="flex-1">

                {/* Header */}
                <header className="flex items-center justify-between border-b bg-white px-6 py-4">

                    <div>
                        <h2 className="font-semibold text-gray-800">
                            Bonjour, {user?.nom || "Utilisateur"}
                        </h2>

                        <p className="text-sm text-gray-500">
                            Bienvenue sur GeoAssist
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-[#FCE5DF] px-4 py-2 text-sm font-medium text-[#D94A32] hover:bg-[#F8D3C9]"
                    >
                        Déconnexion
                    </button>

                </header>

                {/* Page Content */}
                <main className="p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}