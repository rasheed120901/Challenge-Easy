"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function HardChallenge() {
  const [showHints, setShowHints] = useState(false)
  const [showAssembly, setShowAssembly] = useState(false)

  // The payload is split across different log files
  const logFiles = [
    {
      name: "auth.log",
      entries: [
        { timestamp: "2024-01-15 09:15:23", message: "User session started" },
        { timestamp: "2024-01-15 09:16:45", message: "Permission check passed", payload: "c3FsX2lu" },
        { timestamp: "2024-01-15 09:17:12", message: "Database query executed" },
      ],
    },
    {
      name: "security.log",
      entries: [
        { timestamp: "2024-01-15 09:18:33", message: "Firewall rule applied" },
        { timestamp: "2024-01-15 09:19:01", message: "Alert triggered", payload: "amVjdGlv" },
        { timestamp: "2024-01-15 09:19:28", message: "Intrusion attempt blocked" },
      ],
    },
    {
      name: "system.log",
      entries: [
        { timestamp: "2024-01-15 09:20:15", message: "Memory usage: 78%" },
        { timestamp: "2024-01-15 09:20:42", message: "Anomaly detected", payload: "bg==" },
        { timestamp: "2024-01-15 09:21:09", message: "System status: healthy" },
      ],
    },
  ]

  // Fragments in order: c3FsX2lu + amVjdGlv + bg== = sql_injection (when decoded)
  const fragments = ["c3FsX2lu", "amVjdGlv", "bg=="]
  const concatenated = fragments.join("")
  const decoded = atob(concatenated)

  return (
    <div className="space-y-6">
      {logFiles.map((file, fileIndex) => (
        <Card key={fileIndex} className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-cyan-400 flex items-center gap-2">
              <Badge variant="outline" className="text-xs bg-slate-700">
                {file.name}
              </Badge>
            </CardTitle>
            <CardDescription className="text-slate-400">Log entries from {file.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 font-mono text-sm">
              {file.entries.map((entry, entryIndex) => (
                <div
                  key={entryIndex}
                  className={`p-3 rounded border ${
                    entry.payload
                      ? "bg-orange-500/10 border-orange-500/30 text-orange-300"
                      : "bg-slate-700/30 border-slate-600/30 text-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <span className="text-slate-500">{entry.timestamp}</span>
                    <span className="flex-1">{entry.message}</span>
                    {entry.payload && <span className="text-orange-400 font-bold">PAYLOAD: {entry.payload}</span>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      <Card className="bg-red-500/10 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-red-400">Payload Assembly</CardTitle>
          <CardDescription className="text-red-300">
            Found {fragments.length} scattered payload fragments
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex gap-2 mb-4">
              <Button
                onClick={() => setShowHints(!showHints)}
                className="bg-red-600 hover:bg-red-700 text-white text-sm"
              >
                {showHints ? "Hide" : "Show"} Hints
              </Button>
              <Button
                onClick={() => setShowAssembly(!showAssembly)}
                className="bg-red-600 hover:bg-red-700 text-white text-sm"
              >
                {showAssembly ? "Hide" : "Show"} Assembly
              </Button>
            </div>

            {showHints && (
              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30 mb-4">
                <p className="text-blue-300 text-sm space-y-2">
                  <div>
                    <strong>Step 1:</strong> Find all fragments marked with "PAYLOAD:" in the logs
                  </div>
                  <div>
                    <strong>Step 2:</strong> They appear in order: first in auth.log, then security.log, then system.log
                  </div>
                  <div>
                    <strong>Step 3:</strong> Concatenate them together in that order
                  </div>
                  <div>
                    <strong>Step 4:</strong> Decode the result using base64
                  </div>
                  <div>
                    <strong>Step 5:</strong> The decoded text is your flag!
                  </div>
                </p>
              </div>
            )}
          </div>

          {showAssembly && (
            <div className="space-y-3">
              <div>
                <p className="text-slate-300 mb-2 text-sm">Fragments Found:</p>
                <div className="space-y-2">
                  {fragments.map((fragment, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-700/50 text-slate-200 font-mono text-sm">
                      Fragment {idx + 1}: {fragment}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-slate-300 mb-2 text-sm">Concatenated:</p>
                <div className="p-3 rounded bg-slate-700/50 text-slate-200 font-mono text-sm break-all">
                  {concatenated}
                </div>
              </div>

              <div>
                <p className="text-slate-300 mb-2 text-sm">Decoded (Base64):</p>
                <div className="p-3 rounded bg-slate-700/50 text-green-400 font-mono text-sm break-all">{decoded}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
