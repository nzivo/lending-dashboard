"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Search,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Banknote,
  RefreshCw,
  Eye,
  Phone,
  MessageSquare,
} from "lucide-react"

// Mock data for loans
const allLoans = [
  { id: "LN001", employee: "Wanjiru Kamau", phone: "+254712345678", company: "Acme Corp", amount: 8000, interest: 400, total: 8400, channel: "USSD", status: "disbursed", requestDate: "2026-04-10", dueDate: "2026-04-28", disbursedAt: "2026-04-10 14:32" },
  { id: "LN002", employee: "Kibe Mwangi", phone: "+254723456789", company: "Acme Corp", amount: 12000, interest: 600, total: 12600, channel: "WhatsApp", status: "pending_repayment", requestDate: "2026-04-08", dueDate: "2026-04-25", disbursedAt: "2026-04-08 09:15" },
  { id: "LN003", employee: "Aisha Mohamed", phone: "+254734567890", company: "TechStart Ltd", amount: 5000, interest: 250, total: 5250, channel: "USSD", status: "repaid", requestDate: "2026-03-15", dueDate: "2026-03-30", disbursedAt: "2026-03-15 11:20", repaidAt: "2026-03-28" },
  { id: "LN004", employee: "James Ochieng", phone: "+254745678901", company: "TechStart Ltd", amount: 15000, interest: 750, total: 15750, channel: "USSD", status: "overdue", requestDate: "2026-03-01", dueDate: "2026-03-15", disbursedAt: "2026-03-01 16:45" },
  { id: "LN005", employee: "Grace Njeri", phone: "+254756789012", company: "Global Finance", amount: 10000, interest: 500, total: 10500, channel: "WhatsApp", status: "failed", requestDate: "2026-04-12", dueDate: "-", failReason: "Insufficient Paybill balance" },
  { id: "LN006", employee: "Peter Otieno", phone: "+254767890123", company: "Acme Corp", amount: 6000, interest: 300, total: 6300, channel: "USSD", status: "pending_repayment", requestDate: "2026-04-11", dueDate: "2026-04-28", disbursedAt: "2026-04-11 08:50" },
  { id: "LN007", employee: "Mary Wambui", phone: "+254778901234", company: "Global Finance", amount: 9000, interest: 450, total: 9450, channel: "USSD", status: "disbursed", requestDate: "2026-04-12", dueDate: "2026-04-30", disbursedAt: "2026-04-12 10:22" },
]

// Mock data for failed disbursements
const failedDisbursements = [
  { id: "FD001", employee: "Grace Njeri", phone: "+254756789012", company: "Global Finance", amount: 10000, reason: "Insufficient Paybill balance", requestDate: "2026-04-12", retryCount: 0 },
  { id: "FD002", employee: "Daniel Kimani", phone: "+254789012345", company: "Acme Corp", amount: 7500, reason: "M-Pesa timeout", requestDate: "2026-04-11", retryCount: 1 },
  { id: "FD003", employee: "Lucy Muthoni", phone: "+254790123456", company: "TechStart Ltd", amount: 5000, reason: "Invalid phone number", requestDate: "2026-04-10", retryCount: 2 },
]

const companies = ["All Companies", "Acme Corp", "TechStart Ltd", "Global Finance"]
const statuses = ["All Status", "Disbursed", "Pending Repayment", "Repaid", "Overdue", "Failed"]

export default function LoansPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCompany, setSelectedCompany] = useState("All Companies")
  const [selectedStatus, setSelectedStatus] = useState("All Status")
  const [viewLoanDialog, setViewLoanDialog] = useState(false)
  const [selectedLoan, setSelectedLoan] = useState<typeof allLoans[0] | null>(null)

  const filteredLoans = allLoans.filter(loan => {
    const matchesSearch = loan.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.phone.includes(searchTerm)
    const matchesCompany = selectedCompany === "All Companies" || loan.company === selectedCompany
    const matchesStatus = selectedStatus === "All Status" || loan.status.toLowerCase().replace("_", " ") === selectedStatus.toLowerCase()
    return matchesSearch && matchesCompany && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "disbursed":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Disbursed</Badge>
      case "pending_repayment":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending Repayment</Badge>
      case "repaid":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Repaid</Badge>
      case "overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Overdue</Badge>
      case "failed":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getChannelBadge = (channel: string) => {
    switch (channel) {
      case "USSD":
        return <Badge variant="outline" className="gap-1"><Phone className="h-3 w-3" />USSD</Badge>
      case "WhatsApp":
        return <Badge variant="outline" className="gap-1 border-green-300 text-green-700"><MessageSquare className="h-3 w-3" />WhatsApp</Badge>
      default:
        return <Badge variant="outline">{channel}</Badge>
    }
  }

  const handleRetry = (id: string) => {
    console.log("Retrying disbursement:", id)
  }

  // Calculate stats
  const totalDisbursed = allLoans.filter(l => l.status !== "failed").reduce((sum, l) => sum + l.amount, 0)
  const pendingRepayment = allLoans.filter(l => l.status === "pending_repayment" || l.status === "disbursed").reduce((sum, l) => sum + l.total, 0)
  const overdueAmount = allLoans.filter(l => l.status === "overdue").reduce((sum, l) => sum + l.total, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Loan Management</h1>
        <p className="text-muted-foreground">Monitor loan requests, disbursements, and repayments</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Disbursed (This Month)</p>
                <p className="text-2xl font-bold text-foreground">KES {totalDisbursed.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Banknote className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Repayment</p>
                <p className="text-2xl font-bold text-foreground">KES {pendingRepayment.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overdue Amount</p>
                <p className="text-2xl font-bold text-foreground">KES {overdueAmount.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold text-foreground">94.2%</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Loans</TabsTrigger>
          <TabsTrigger value="active">Active Loans</TabsTrigger>
          <TabsTrigger value="failed">Failed Disbursements</TabsTrigger>
        </TabsList>

        {/* All Loans Tab */}
        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle>Loan Records</CardTitle>
                <div className="flex flex-wrap gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, ID, phone..."
                      className="pl-9 w-64"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {companies.map(company => (
                        <SelectItem key={company} value={company}>{company}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map(status => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loan ID</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Amount (KES)</TableHead>
                    <TableHead>Interest</TableHead>
                    <TableHead>Total Due</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLoans.map((loan) => (
                    <TableRow key={loan.id}>
                      <TableCell className="font-medium">{loan.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{loan.employee}</p>
                          <p className="text-xs text-muted-foreground">{loan.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>{loan.company}</TableCell>
                      <TableCell>{loan.amount.toLocaleString()}</TableCell>
                      <TableCell>{loan.interest.toLocaleString()}</TableCell>
                      <TableCell className="font-medium">{loan.total.toLocaleString()}</TableCell>
                      <TableCell>{getChannelBadge(loan.channel)}</TableCell>
                      <TableCell>{getStatusBadge(loan.status)}</TableCell>
                      <TableCell>{loan.dueDate}</TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setSelectedLoan(loan)
                            setViewLoanDialog(true)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Active Loans Tab */}
        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Loans</CardTitle>
              <CardDescription>
                Loans that are currently disbursed and awaiting repayment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loan ID</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Total Due (KES)</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Disbursed At</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Days Remaining</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allLoans.filter(l => ["disbursed", "pending_repayment", "overdue"].includes(l.status)).map((loan) => {
                    const dueDate = new Date(loan.dueDate)
                    const today = new Date()
                    const daysRemaining = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                    return (
                      <TableRow key={loan.id}>
                        <TableCell className="font-medium">{loan.id}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{loan.employee}</p>
                            <p className="text-xs text-muted-foreground">{loan.phone}</p>
                          </div>
                        </TableCell>
                        <TableCell>{loan.company}</TableCell>
                        <TableCell className="font-medium">{loan.total.toLocaleString()}</TableCell>
                        <TableCell>{getChannelBadge(loan.channel)}</TableCell>
                        <TableCell>{loan.disbursedAt}</TableCell>
                        <TableCell>{loan.dueDate}</TableCell>
                        <TableCell>
                          <Badge variant={daysRemaining < 0 ? "destructive" : daysRemaining <= 3 ? "secondary" : "outline"}>
                            {daysRemaining < 0 ? `${Math.abs(daysRemaining)} days overdue` : `${daysRemaining} days`}
                          </Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(loan.status)}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Failed Disbursements Tab */}
        <TabsContent value="failed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Failed Disbursements</CardTitle>
              <CardDescription>
                Loan requests that failed during disbursement. Credit limits are not consumed until successful disbursement.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Amount (KES)</TableHead>
                    <TableHead>Failure Reason</TableHead>
                    <TableHead>Request Date</TableHead>
                    <TableHead>Retry Count</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {failedDisbursements.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.employee}</p>
                          <p className="text-xs text-muted-foreground">{item.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>{item.company}</TableCell>
                      <TableCell>{item.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <span className="text-red-600 text-sm">{item.reason}</span>
                      </TableCell>
                      <TableCell>{item.requestDate}</TableCell>
                      <TableCell>{item.retryCount}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-1"
                            onClick={() => handleRetry(item.id)}
                            disabled={item.retryCount >= 3}
                          >
                            <RefreshCw className="h-3 w-3" />
                            Retry
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* View Loan Dialog */}
      <Dialog open={viewLoanDialog} onOpenChange={setViewLoanDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Loan Details</DialogTitle>
            <DialogDescription>
              Complete information about this loan request
            </DialogDescription>
          </DialogHeader>
          {selectedLoan && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <p className="text-sm text-muted-foreground">Loan ID</p>
                  <p className="font-bold text-lg">{selectedLoan.id}</p>
                </div>
                {getStatusBadge(selectedLoan.status)}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Employee</Label>
                  <p className="font-medium">{selectedLoan.employee}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Phone</Label>
                  <p className="font-medium">{selectedLoan.phone}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Company</Label>
                  <p className="font-medium">{selectedLoan.company}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Channel</Label>
                  <div className="mt-1">{getChannelBadge(selectedLoan.channel)}</div>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-muted-foreground mb-3 block">Loan Details</Label>
                <div className="bg-muted rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Principal Amount</span>
                    <span className="font-medium">KES {selectedLoan.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interest (5%)</span>
                    <span className="font-medium">KES {selectedLoan.interest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-medium">Total Repayable</span>
                    <span className="font-bold text-primary">KES {selectedLoan.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <Label className="text-muted-foreground">Request Date</Label>
                  <p className="font-medium">{selectedLoan.requestDate}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Due Date</Label>
                  <p className="font-medium">{selectedLoan.dueDate}</p>
                </div>
                {selectedLoan.disbursedAt && (
                  <div>
                    <Label className="text-muted-foreground">Disbursed At</Label>
                    <p className="font-medium">{selectedLoan.disbursedAt}</p>
                  </div>
                )}
                {selectedLoan.repaidAt && (
                  <div>
                    <Label className="text-muted-foreground">Repaid At</Label>
                    <p className="font-medium">{selectedLoan.repaidAt}</p>
                  </div>
                )}
              </div>

              {selectedLoan.failReason && (
                <div className="border-t pt-4">
                  <Label className="text-muted-foreground">Failure Reason</Label>
                  <p className="mt-1 p-3 bg-red-50 text-red-800 rounded-lg text-sm">
                    {selectedLoan.failReason}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewLoanDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
