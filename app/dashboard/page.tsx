"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Users,
  TrendingUp,
  DollarSign,
  Activity,
} from "lucide-react"

// Mock data
const stats = {
  onboardedCompanies: 48,
  activeCompanies: 42,
  activeEmployees: 1247,
  avgDailyTransactions: 156,
}

const monthlyRevenue: Record<string, number[]> = {
  "2024": [245000, 312000, 287000, 356000, 402000, 378000, 421000, 445000, 398000, 467000, 512000, 534000],
  "2025": [523000, 567000, 612000, 589000, 634000, 678000, 712000, 745000, 698000, 756000, 812000, 867000],
  "2026": [845000, 892000, 934000, 912000, 0, 0, 0, 0, 0, 0, 0, 0],
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const recentLoans = [
  { id: "LN-001245", employee: "Grace Wanjiku", company: "Safaricom PLC", amount: 25000, status: "approved", date: "2026-04-13" },
  { id: "LN-001244", employee: "Peter Omondi", company: "KCB Bank", amount: 15000, status: "pending", date: "2026-04-13" },
  { id: "LN-001243", employee: "Faith Muthoni", company: "Equity Bank", amount: 30000, status: "approved", date: "2026-04-12" },
  { id: "LN-001242", employee: "James Kiprop", company: "NCBA Bank", amount: 20000, status: "disbursed", date: "2026-04-12" },
  { id: "LN-001241", employee: "Mary Akinyi", company: "Safaricom PLC", amount: 18000, status: "approved", date: "2026-04-12" },
  { id: "LN-001240", employee: "David Mutua", company: "Kenya Airways", amount: 45000, status: "rejected", date: "2026-04-11" },
  { id: "LN-001239", employee: "Susan Chebet", company: "Cooperative Bank", amount: 12000, status: "disbursed", date: "2026-04-11" },
  { id: "LN-001238", employee: "John Kamau", company: "Stanbic Bank", amount: 35000, status: "approved", date: "2026-04-11" },
  { id: "LN-001237", employee: "Nancy Wambui", company: "Barclays Bank", amount: 22000, status: "pending", date: "2026-04-10" },
  { id: "LN-001236", employee: "Michael Otieno", company: "I&M Bank", amount: 28000, status: "disbursed", date: "2026-04-10" },
  { id: "LN-001235", employee: "Lucy Njeri", company: "DTB Bank", amount: 16000, status: "approved", date: "2026-04-10" },
  { id: "LN-001234", employee: "Robert Kiptoo", company: "Family Bank", amount: 40000, status: "approved", date: "2026-04-09" },
  { id: "LN-001233", employee: "Anne Wairimu", company: "Safaricom PLC", amount: 19000, status: "disbursed", date: "2026-04-09" },
  { id: "LN-001232", employee: "Samuel Ochieng", company: "KCB Bank", amount: 32000, status: "pending", date: "2026-04-08" },
  { id: "LN-001231", employee: "Catherine Nyambura", company: "Equity Bank", amount: 24000, status: "approved", date: "2026-04-08" },
]

const statusColors: Record<string, string> = {
  approved: "bg-primary/10 text-primary border-primary/20",
  pending: "bg-secondary/30 text-secondary-foreground border-secondary/40",
  disbursed: "bg-green-100 text-green-700 border-green-200",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
}

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState("2026")
  const currentMonth = new Date().getMonth()
  
  const currentYearRevenue = monthlyRevenue[selectedYear] || []
  const totalRevenue = currentYearRevenue.reduce((a, b) => a + b, 0)
  const validMonths = currentYearRevenue.filter(r => r > 0).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your platform.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Onboarded Companies
            </CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.onboardedCompanies}</div>
            <p className="text-xs text-muted-foreground mt-1">Total companies registered</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Companies
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.activeCompanies}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-primary font-medium">
                {Math.round((stats.activeCompanies / stats.onboardedCompanies) * 100)}%
              </span>{" "}
              activation rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Employees
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.activeEmployees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all companies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Daily Transactions
            </CardTitle>
            <Activity className="h-4 w-4 text-secondary-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.avgDailyTransactions}</div>
            <p className="text-xs text-muted-foreground mt-1">Loan requests per day</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Card */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle className="text-lg font-semibold text-foreground">Monthly Revenue</CardTitle>
              <CardDescription>Total revenue generated per month</CardDescription>
            </div>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 mb-6">
            <DollarSign className="h-5 w-5 text-secondary-foreground" />
            <span className="text-2xl font-bold text-foreground">
              KES {totalRevenue.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground">
              ({validMonths} {validMonths === 1 ? "month" : "months"})
            </span>
          </div>
          
          {/* Simple bar chart */}
          <div className="flex items-end gap-2 h-48">
            {months.map((month, index) => {
              const value = currentYearRevenue[index] || 0
              const maxValue = Math.max(...currentYearRevenue)
              const height = maxValue > 0 ? (value / maxValue) * 100 : 0
              const isCurrentMonth = selectedYear === "2026" && index === currentMonth
              const isFuture = selectedYear === "2026" && index > currentMonth
              
              return (
                <div key={month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center justify-end h-40">
                    {value > 0 && (
                      <span className="text-xs text-muted-foreground mb-1 hidden sm:block">
                        {(value / 1000).toFixed(0)}K
                      </span>
                    )}
                    <div
                      className={`w-full max-w-8 rounded-t transition-all ${
                        isFuture
                          ? "bg-muted"
                          : isCurrentMonth
                          ? "bg-secondary"
                          : "bg-primary"
                      }`}
                      style={{ height: `${height}%`, minHeight: value > 0 ? "4px" : "0" }}
                    />
                  </div>
                  <span className={`text-xs ${isCurrentMonth ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {month}
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Loans Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Recent Loans</CardTitle>
          <CardDescription>Latest 15 loan requests across all companies</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Loan ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Company</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentLoans.map((loan) => (
                  <tr key={loan.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{loan.id}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{loan.employee}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground hidden md:table-cell">{loan.company}</td>
                    <td className="py-3 px-4 text-sm text-foreground text-right font-medium">
                      KES {loan.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={`capitalize ${statusColors[loan.status]}`}>
                        {loan.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground hidden sm:table-cell">
                      {new Date(loan.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
