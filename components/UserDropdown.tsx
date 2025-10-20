'use client'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import NavItems from "./NavItems";
import { signOut } from "@/lib/actions/auth.actions";
import { useState } from "react";
import { TailSpin } from "react-loader-spinner";
import { useLoading } from "./LoadingProvider";

const UserDropdown = ({ user, initialStocks }: { user: User, initialStocks: StockWithWatchlistStatus[] }) => {
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const { setLoading, setLoadingMessage } = useLoading();

    const handleSignOut = async () => {
        setIsLoggingOut(true);
        setLoading(true);
        setLoadingMessage("Đang đăng xuất...");

        try {
            await signOut();
            router.push("/sign-in");
        } catch (error) {
            console.error("Logout error:", error);
            setIsLoggingOut(false);
            setLoading(false);
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3 text-gray-4 hover:text-yellow-500">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="/assets/images/avatar.png" />
                        <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                            {user.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:flex flex-col items-start">
                        <span className="text-base font-medium text-gray-400">
                            {user.name}
                        </span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="text-gray-400">
                <DropdownMenuLabel>
                    <div className="flex relative items-center gap-3 py-2">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src="/assets/images/avatar.png" />
                            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                                {user.name[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className="text-base font-medium text-gray-400">
                                {user.name}
                            </span>
                            <span className="text-sm">{user.email}</span>
                        </div>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-600" />
                <DropdownMenuItem
                    className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer"
                    onClick={handleSignOut}
                    disabled={isLoggingOut}
                >
                    {isLoggingOut ? (
                        <div className="flex items-center">
                            <TailSpin
                                height="16"
                                width="16"
                                color="#EAB308"
                                ariaLabel="logging-out"
                                radius="1"
                                wrapperStyle={{}}
                                wrapperClass="mr-2"
                                visible={true}
                            />
                            Đang đăng xuất...
                        </div>
                    ) : (
                        <>
                            <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
                            Logout
                        </>
                    )}
                </DropdownMenuItem>
                <DropdownMenuSeparator className="hidden sm:block bg-gray-600" />
                <nav className="sm:hidden">
                    <NavItems initialStocks={initialStocks} />
                </nav>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default UserDropdown