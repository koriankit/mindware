"use client"

import './globals.css'
import React, { useEffect } from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ;(async () => {
      const barba = (await import("@barba/core")).default

      barba.init({
        transitions: [
          {
            name: "fade",
            leave({ current }) {
              return new Promise<void>((res) => {
                current.container
                  .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 })
                  .onfinish = () => res()
              })
            },
            enter({ next }) {
              next.container.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 })
            },
          },
        ],
      })
    })()
  }, [])

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Mindware POS – Showcase</title>
        <meta
          name="description"
          content="POS software for retail, pharma, jewelry, FMCG."
        />
      </head>
      <body data-barba="wrapper">
        <div data-barba="container" data-barba-namespace="page">
          {children}
        </div>
      </body>
    </html>
  )
}
