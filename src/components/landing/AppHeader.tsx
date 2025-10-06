import Link from "next/link";
import Image from "next/image";
import {SignInButton, SignUpButton} from "@clerk/nextjs";
import {Button} from "@/components/ui/button";
import {DoorOpen} from 'lucide-react';

const AppHeader = () => {
    return (
        <nav className={"fixed top-0 right-0 left-0 z-50 px-6 py-2 border-b border-border/50 bg-background/80 backdrop-blur-md h-16"}>
            <div className={"max-w-6xl mx-auto flex items-center justify-between"}>
                <Link href={"/"} className={"flex items-center gap-2"}>
                    <Image src={"/logo.png"} alt={"logo"} width={32} height={32} className={"w-11"}/>
                    <span className={"font-semibold text-xl"}>
                        DentWise
                    </span>
                </Link>
                <div className={"hidden md:flex items-center gap-8"}>
                    <Link href="#" className={"text-muted-foreground hover:text-foreground"}>
                        How it works
                    </Link>
                    <Link href="#" className={"text-muted-foreground hover:text-foreground"}>
                        Pricing
                    </Link>
                    <Link href="#" className={"text-muted-foreground hover:text-foreground"}>
                        About
                    </Link>
                </div>

                <div className={"flex items-center gap-4"}>
                    <SignInButton mode={"modal"} >
                        <Button variant={"ghost"} size={"sm"}>
                        Sign-In
                        </Button>
                    </SignInButton>
                    <SignUpButton mode={"modal"} >
                        <Button size={"sm"}>
                            <DoorOpen /> Get Started
                        </Button>
                    </SignUpButton>
                </div>
            </div>
        </nav>
    )
}
export default AppHeader;