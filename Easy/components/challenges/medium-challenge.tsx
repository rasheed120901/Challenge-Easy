"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function MediumChallenge() {
  const [showDecoded, setShowDecoded] = useState(false)

  const encodedPayload = "eHNzX2F0dGFjayBwYXlsb2FkIGZvdW5kIGluIGxvZ3M="

  const decodedPayload = atob(encodedPayload)

  const logs = [
    {
      level: "INFO",
      message: "User authentication request processed successfully",
      timestamp: "2024-01-15 14:32:10",
    },
    {
      level: "WARNING",
      message: "Suspicious pattern detected in request headers",
      timestamp: "2024-01-15 14:32:45",
    },
    {
      level: "ERROR",
      message: `Malicious payload detected: ${encodedPayload}`,
      timestamp: "2024-01-15 14:33:12",
    },
    {
      level: "INFO",
      message: "Security scan initiated",
      timestamp: "2024-01-15 14:33:50",
    },
    {
      level: "ERROR",
      message: "Attack blocked by WAF (Web Application Firewall)",
      timestamp: "2024-01-15 14:34:15",
    },
  ]

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-cyan-400">Security Event Logs</CardTitle>
          <CardDescription className="text-slate-400">Find the encrypted payload in the logs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 font-mono text-sm">
            {logs.map((log, index) => (
              <div
                key={index}
                className={`p-3 rounded border ${
                  log.level === "ERROR"
                    ? "bg-red-500/10 border-red-500/30 text-red-300"
                    : log.level === "WARNING"
                      ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-300"
                      : "bg-slate-700/30 border-slate-600/30 text-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <span className="font-bold min-w-20">[{log.level}]</span>
                  <span className="flex-1">{log.message}</span>
                  <span className="text-slate-500 text-xs whitespace-nowrap">{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-yellow-500/10 border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-yellow-400">Payload Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-slate-300 mb-2">Encoded Payload:</p>
            <div className="p-3 rounded bg-slate-700/50 text-slate-200 font-mono text-sm break-all">
              {encodedPayload}
            </div>
          </div>

          <Button
            onClick={() => setShowDecoded(!showDecoded)}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-white"
          >
            {showDecoded ? "Hide" : "Show"} Decoded Payload
          </Button>

          {showDecoded && (
            <div>
              <p className="text-slate-300 mb-2">Decoded Payload (Base64):</p>
              <div className="p-3 rounded bg-slate-700/50 text-green-400 font-mono text-sm break-all">
                {decodedPayload}
              </div>
            </div>
          )}

          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
            <p className="text-blue-300 text-sm">
              <strong>Hint:</strong> The payload is encoded in base64. You can decode it online or with a tool. The
              decoded text is your flag!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
