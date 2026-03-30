'use client';
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Logo2 = () => {
  return (
    <Link
      href="/"
      className={`flex justify-center items-center h-full shrink-0`}
    >
      <Image
        src="/logo-rocket-reels-2.png"
        alt={"logo"}
        width={200}
        height={30}
        priority
        className="w-full max-w-43.5"
      />
    </Link>
  )
}

export default Logo2