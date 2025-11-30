"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import EasyChallenge from "@/components/challenges/easy-challenge"

export default function Home() {
  const [flagInput, setFlagInput] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const correctFlag = "jsmith"

  const handleSubmit = () => {
    const userFlag = flagInput.trim().toLowerCase()
    const expectedFlag = `flag{${correctFlag}}`

    if (userFlag === expectedFlag) {
      setIsCorrect(true)
      setSubmitted(true)
    } else {
      setIsCorrect(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white">Log Hunt - Easy Challenge</h1>
          <p className="text-slate-400 mt-2">
            Analyze the login attempts and find which account successfully logged in
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Challenge Logs */}
          <div className="lg:col-span-2">
            <EasyChallenge />
          </div>

          {/* Right: Flag Submission */}
          <div>
            <Card className="bg-slate-800/50 border-slate-700/50 sticky top-4">
              <CardHeader>
                <CardTitle className="text-white">Submit Flag</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Enter flag as:</label>
                  <p className="text-xs text-slate-400 mb-3">flag{"{username}"}</p>
                  <Input
                    type="text"
                    placeholder="flag{...}"
                    value={flagInput}
                    onChange={(e) => setFlagInput(e.target.value)}
                    className="bg-slate-900 border-slate-600 text-white placeholder-slate-500"
                    onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold"
                >
                  Submit
                </Button>

                {submitted && (
                  <div
                    className={`p-3 rounded text-sm font-medium text-center ${
                      isCorrect
                        ? "bg-slate-700/30 border border-slate-600 text-slate-200"
                        : "bg-slate-700/30 border border-slate-600 text-slate-200"
                    }`}
                  >
                    {isCorrect ? "Correct! 🎉" : "Incorrect, try again"}
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <p className="text-xs text-slate-400 font-semibold mb-3">Challenge:</p>
                  <ul className="space-y-2 text-xs text-slate-400">
                    <li>• Review all login attempts</li>
                    <li>• Identify the successful login</li>
                    <li>• Extract the username</li>
                    <li>• Format and submit as flag</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
