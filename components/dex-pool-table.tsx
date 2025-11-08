"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ExternalLink, Copy, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export interface DexPool {
  id: string
  name: string
  pair: string
  volume24h: string
  volumeChange: number // percentage change
  tvl: string
  address: string
  description: string
  color: string
  url: string
  status: "active" | "inactive" | "maintenance"
  fees: string
}

interface DexPoolTableProps {
  pools: DexPool[]
  className?: string
}

const statusColors = {
  active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  inactive: "bg-red-500/10 text-red-400 border-red-500/20",
  maintenance: "bg-amber-500/10 text-amber-400 border-amber-500/20"
}

const statusIcons = {
  active: <div className="w-2 h-2 rounded-full bg-emerald-400" />,
  inactive: <div className="w-2 h-2 rounded-full bg-red-400" />,
  maintenance: <div className="w-2 h-2 rounded-full bg-amber-400" />
}

export function DexPoolTable({ pools, className }: DexPoolTableProps) {
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null)

  const copyToClipboard = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address)
      setCopiedAddress(address)
      setTimeout(() => setCopiedAddress(null), 2000)
    } catch (err) {
      console.error('Failed to copy address:', err)
    }
  }

  const formatVolumeChange = (change: number) => {
    if (change > 0) {
      return (
        <div className="flex items-center gap-1 text-green-400">
          <TrendingUp className="h-3 w-3" />
          <span>+{change}%</span>
        </div>
      )
    } else if (change < 0) {
      return (
        <div className="flex items-center gap-1 text-red-400">
          <TrendingDown className="h-3 w-3" />
          <span>{change}%</span>
        </div>
      )
    }
    return (
      <div className="flex items-center gap-1 text-muted-foreground">
        <Minus className="h-3 w-3" />
        <span>{change}%</span>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <div className="gradient-border">
        <div className="p-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-foreground">DEX Pool</TableHead>
                  <TableHead className="text-foreground">Contract Address</TableHead>
                  <TableHead className="text-foreground">Volume (24h)</TableHead>
                  <TableHead className="text-foreground">Change</TableHead>
                  <TableHead className="text-foreground">TVL</TableHead>
                  <TableHead className="text-foreground">Fees</TableHead>
                  <TableHead className="text-foreground">Status</TableHead>
                  <TableHead className="text-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pools.map((pool, index) => (
                  <motion.tr
                    key={pool.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-border/50 hover:bg-muted/20"
                  >
                    <TableCell className="font-medium text-foreground">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: pool.color }}
                        />
                        <div>
                          <div className="font-semibold">{pool.name}</div>
                          <div className="text-xs text-muted-foreground">{pool.pair}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <button
                        className="font-mono text-xs hover:text-foreground transition-colors flex items-center gap-1"
                        onClick={() => copyToClipboard(pool.address)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            copyToClipboard(pool.address)
                          }
                        }}
                        title="Click to copy address"
                      >
                        <span>{pool.address.slice(0, 8)}...{pool.address.slice(-8)}</span>
                        <Copy className="h-3 w-3" />
                      </button>
                      {copiedAddress === pool.address && (
                        <div className="text-xs text-green-400 mt-1">Copied!</div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">
                      {pool.volume24h}
                    </TableCell>
                    <TableCell>
                      {formatVolumeChange(pool.volumeChange)}
                    </TableCell>
                    <TableCell className="font-medium">
                      {pool.tvl}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {pool.fees}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`flex items-center gap-1 w-fit ${statusColors[pool.status]}`}
                      >
                        {statusIcons[pool.status]}
                        <span className="capitalize">{pool.status}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="border-gold-text/20 hover:border-gold-text/40 hover:bg-gold-text/5"
                      >
                        <a
                          href={pool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              window.open(pool.url, '_blank', 'noopener,noreferrer')
                            }
                          }}
                          role="button"
                          tabIndex={0}
                        >
                          <ExternalLink className="h-3 w-3" />
                          View
                        </a>
                      </Button>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Data updated every 60 seconds. Volume changes reflect 24h performance. Click addresses to copy to clipboard.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
