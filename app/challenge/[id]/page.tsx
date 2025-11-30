"use client"

import type React from "react"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import EasyChallenge from "@/components/challenges/easy-challenge"
import MediumChallenge from "@/components/challenges/medium-challenge"
import HardChallenge from "@/components/challenges/hard-challenge"

export default function ChallengePage() {
  const params = useParams()
  const router = useRouter()
  const challengeId = params.id as string
  const [flag, setFlag] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [message, setMessage] = useState("")

  const challengeConfigs = {
    easy: {
      title: "Easy Challenge - Find the Successful Login",
      description: "Analyze the login attempts to find which username successfully logged in.",
      correctFlag: "FLAG{admin}",
      component: EasyChallenge,
    },
    medium: {
      title: "Medium Challenge - Decode the Payload",
      description: "Find and decode the malicious payload encrypted in base64.",
      correctFlag: "FLAG{xss_attack}",
      component: MediumChallenge,
    },
    hard: {
      title: "Hard Challenge - Reassemble & Decode",
      description: "Find scattered payload fragments, concatenate them, and decode.",
      correctFlag: "FLAG{sql_injection}",
      component: HardChallenge,
    },
  }

  const challenge = challengeConfigs[challengeId as keyof typeof challengeConfigs]

  if (!challenge) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-red-400 mb-4">Challenge not found</p>
            <Link href="/">
              <Button className="bg-cyan-500 hover:bg-cyan-600">Back Home</Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    )
  }

  const Component = challenge.component

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedFlag = flag.trim().toUpperCase()
    const correct = trimmedFlag === challenge.correctFlag.toUpperCase()
    setIsCorrect(correct)
    setSubmitted(true)
    setMessage(correct ? "Correct! You found the flag!" : "Incorrect. Try again!")
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <Link href="/" className="text-slate-400 hover:text-slate-200 mb-4 inline-block">
            ← Back Home
          </Link>
          <h1 className="text-3xl font-bold text-white">{challenge.title}</h1>
          <p className="text-slate-400 mt-2">{challenge.description}</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Challenge Content */}
          <div className="lg:col-span-2">
            <Component />
          </div>

          {/* Submission Panel */}
          <div>
            <Card className="bg-slate-800/50 border-slate-700/50 sticky top-8">
              <CardHeader>
                <CardTitle className="text-cyan-400">Submit Flag</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-300 block mb-2">Enter the flag:</label>
                    <Input
                      type="text"
                      placeholder="FLAG{...}"
                      value={flag}
                      onChange={(e) => setFlag(e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-500"
                      disabled={submitted && isCorrect}
                    />
                  </div>
                  <Button
                    type="submit"
                    className={`w-full font-semibold ${
                      isCorrect ? "bg-green-500 hover:bg-green-600" : "bg-cyan-500 hover:bg-cyan-600"
                    } text-white`}
                    disabled={submitted && isCorrect}
                  >
                    {submitted && isCorrect ? "Challenge Complete!" : "Submit Flag"}
                  </Button>

                  {submitted && (
                    <div
                      className={`p-3 rounded-lg text-sm font-semibold ${
                        isCorrect
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }`}
                    >
                      {message}
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
