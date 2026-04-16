'use client';
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Logo = () => {
  return (
    <Link
      href="/"
      className={`bg-(--black--light) rounded-lg flex justify-center items-center h-full shrink-0 w-auto! p-4`}
    >
      {/* Desktop (>=992px): logo chu day du */}
      <Image
        src="/RR_logo_onBlack.png"
        alt="Rocket Reals"
        width={200}
        height={30}
        priority
        className="w-full max-w-43.5 max-[991px]:hidden"
        style={{ height: "auto" }}
      />
      {/* Mobile (<=991px): icon vuong nho gon */}
      <Image
        src="/RR_icon_onBlack.png"
        alt="Rocket Reals"
        width={36}
        height={36}
        priority
        className="hidden max-[991px]:block"
        style={{ height: "auto" }}
      />
    </Link>
  )
}

export default Logo
