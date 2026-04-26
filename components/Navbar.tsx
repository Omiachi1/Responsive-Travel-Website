"use client"
import { NAV_LINKS } from "@/constants"
import Image from "next/image"
import Link from "next/link"
import Button from "./Button"
import { useState } from "react"

const Navbar = () => {

    const [open, setOpen] = useState(false);

    return (
        <nav className="flexBetween max-container padding-container  relative z-30 py-5">

            <Link href="/">
                <Image src="/hilink-logo.svg" alt="logo" width={74} height={29} />
            </Link>

            <ul className="hidden h-full gap-12 lg:flex">
                {NAV_LINKS.map((link) => (
                    <li key={link.key}>
                        <Link
                            href={link.href}
                            className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="lg:flexCenter hidden">
                <Button
                    type="button"
                    title="Login"
                    icon="/user.svg"
                    variant="btn_green"
                />
            </div>

            <Image
                src={open ? "/close.svg" : "/menu.svg"}
                alt="menu"
                width={32}
                height={32}
                className="inline-block cursor-pointer lg:hidden"
                onClick={() => setOpen(!open)}
            />

            {open && (
                <div className={`absolute top-0 left-0 w-full h-screen/2 bg-black/10 backdrop-blur-sm border flex flex-col items-center justify-center gap-10 lg:hidden  transition-all duration-1000 ease-in-out ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}`}>
                    <Image
                        src="/close.svg"
                        alt="close"
                        width={32}
                        height={32}
                        className="absolute top-6 right-6 cursor-pointer"
                        onClick={() => setOpen(false)}
                    />
                    <div className="flex flex-col items-center justify-center gap-8 py-8">
                        {NAV_LINKS.map((link) => (
                            <Link key={link.key}
                                href={link.href}
                                className="text-green-50 text-md">
                                {link.label}
                            </Link>
                        ))}

                        <Button
                            type="button"
                            title="Login"
                            icon="/user.svg"
                            variant="btn_green" />
                    </div>


                </div>
            )}

        </nav>
    )
}

export default Navbar