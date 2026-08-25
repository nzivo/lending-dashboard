"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Banknote,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

// Mock data
const portfolioSummary = {
  totalPortfolioValue: 48750000,
  outstandingBalance: 31200000,
  atRiskAmount: 2140000,
  repaymentRate: 94.2,
  monthOverMonthGrowth: 8.6,
}

const portfolioByCompany = [
  { company: "Safaricom PLC", outstanding: 6850000, activeLoans: 214, atRisk: 120000, repaymentRate: 97.1 },
  { company: "KCB Bank", outstanding: 5230000, activeLoans: 178, atRisk: 340000, repaymentRate: 92.4 },
  { company: "Equity Bank", outstanding: 4980000, activeLoans: 165, atRisk: 210000, repaymentRate: 95.8 },
  { company: "NCBA Bank", outstanding: 3670000, activeLoans: 122, atRisk: 410000, repaymentRate: 88.6 },
  { company: "Kenya Airways", outstanding: 3120000, activeLoans: 98, atRisk: 560000, repaymentRate: 84.2 },
  { company: "Cooperative Bank", outstanding: 2890000, activeLoans: 87, atRisk: 95000, repaymentRate: 96.7 },
  { company: "Stanbic Bank", outstanding: 2340000, activeLoans: 74, atRisk: 180000, repaymentRate: 93.1 },
  { company: "Barclays Bank", outstanding: 2120000, activeLoans: 69, atRisk: 225000, repaymentRate: 89.3 },
]

const riskBuckets = [
  { label: "Current", range: "0 days overdue", amount: 29060000, color: "bg-green-500" },
  { label: "Watch", range: "1-15 days overdue", amount: 1380000, color: "bg-secondary" },
  { label: "At Risk", range: "16-30 days overdue", amount: 540000, color: "bg-orange-500" },
  { label: "Default Risk", range: "30+ days overdue", amount: 220000, color: "bg-destructive" },
]

export default function PortfolioPage() {
  const [period, setPeriod] = useState("30d")

  const totalRisk = riskBuckets.reduce((sum, b) => sum + b.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loan Portfolio</h1>
          <p className="text-muted-foreground">
            Outstanding balances, repayment performance, and risk exposure across all companies
          </p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="ytd">Year to date</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Portfolio Value
            </CardTitle>
            <Banknote className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              KES {(portfolioSummary.totalPortfolioValue / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUpRight className="h-3 w-3" />
              {portfolioSummary.monthOverMonthGrowth}% vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Outstanding Balance
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-secondary-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              KES {(portfolioSummary.outstandingBalance / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground mt-1">Currently disbursed and unpaid</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              At-Risk Amount
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              KES {(portfolioSummary.atRiskAmount / 1000000).toFixed(2)}M
            </div>
            <p className="text-xs text-destructive flex items-center gap-1 mt-1">
              <ArrowDownRight className="h-3 w-3" />
              4.4% of outstanding balance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Repayment Rate
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{portfolioSummary.repaymentRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">On-time repayments</p>
          </CardContent>
        </Card>
      </div>

      {/* Risk Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <PieChart className="h-5 w-5 text-primary" />
            Risk Breakdown
          </CardTitle>
          <CardDescription>Outstanding balance grouped by days overdue</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {riskBuckets.map((bucket) => {
            const percentage = (bucket.amount / totalRisk) * 100
            return (
              <div key={bucket.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${bucket.color}`} />
                    <span className="font-medium text-foreground">{bucket.label}</span>
                    <span className="text-xs text-muted-foreground">{bucket.range}</span>
                  </div>
                  <span className="text-muted-foreground">
                    KES {(bucket.amount / 1000000).toFixed(2)}M ({percentage.toFixed(1)}%)
                  </span>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Portfolio by Company */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Portfolio by Company</CardTitle>
          <CardDescription>Top companies by outstanding balance</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Outstanding</TableHead>
                <TableHead>Active Loans</TableHead>
                <TableHead>At Risk</TableHead>
                <TableHead className="text-right">Repayment Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {portfolioByCompany.map((row) => (
                <TableRow key={row.company}>
                  <TableCell className="font-medium text-foreground">{row.company}</TableCell>
                  <TableCell>KES {row.outstanding.toLocaleString()}</TableCell>
                  <TableCell>{row.activeLoans}</TableCell>
                  <TableCell>
                    {row.atRisk > 0 ? (
                      <span className="text-orange-600">KES {row.atRisk.toLocaleString()}</span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      className={
                        row.repaymentRate >= 95
                          ? "bg-green-100 text-green-700"
                          : row.repaymentRate >= 90
                          ? "bg-secondary/30 text-secondary-foreground"
                          : "bg-orange-100 text-orange-700"
                      }
                    >
                      {row.repaymentRate}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
