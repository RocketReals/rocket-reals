'use client';
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Logo = () => {
  return (
    <Link
      href="/"
      className={`bg-(--black--light) rounded-lg flex justify-center items-center h-full shrink-0 max-w-55.5 w-auto! p-4`}
    >
      <Image
        src="/logo-rocket-reels.png"
        alt={"logo"}
        width={200}
        height={30}
        priority
        className="w-full max-w-43.5"
      />
    </Link>
  )
}

export default Logo