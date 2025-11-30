"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EasyChallenge() {
  const logs = [
    { timestamp: "2024-01-15 08:12:33", username: "mrodriguez", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:13:01", username: "kchen", status: "FAILED", details: "Account locked" },
    { timestamp: "2024-01-15 08:13:47", username: "pnguyen", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:14:22", username: "tsmith", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:15:05", username: "jsmith", status: "SUCCESS", details: "Auth successful" },
    { timestamp: "2024-01-15 08:15:34", username: "alee", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:16:12", username: "bwilson", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:16:58", username: "cdavis", status: "FAILED", details: "Account locked" },
    { timestamp: "2024-01-15 08:17:41", username: "emorales", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:18:19", username: "fgarcia", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:19:03", username: "gjones", status: "FAILED", details: "Account locked" },
    { timestamp: "2024-01-15 08:19:45", username: "hbrown", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:20:22", username: "imiller", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:21:08", username: "jwhite", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:21:51", username: "ktaylor", status: "FAILED", details: "Account locked" },
    { timestamp: "2024-01-15 08:22:37", username: "lmartin", status: "FAILED", details: "Invalid credentials" },
    { timestamp: "2024-01-15 08:23:14", username: "nthompson", status: "FAILED", details: "Invalid credentials" },
  ]

  return (
    <Card className="bg-slate-800/50 border-slate-700/50">
      <CardHeader>
        <CardTitle className="text-white">Login Attempts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1 font-mono text-sm">
          {logs.map((log, index) => (
            <div key={index} className="p-2 text-slate-300 border-l border-slate-600/30 pl-3">
              <span className="text-slate-400">{log.timestamp}</span>
              <span className="mx-2">|</span>
              <span>{log.username}</span>
              <span className="mx-2">|</span>
              <span>{log.status}</span>
              <span className="mx-2">|</span>
              <span className="text-slate-500">{log.details}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
