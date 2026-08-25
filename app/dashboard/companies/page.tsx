"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  Building2,
  Users,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Eye,
  TrendingUp,
  AlertCircle,
  Clock,
  Banknote,
  UserCheck,
  UserX,
  ArrowUpRight,
} from "lucide-react"

// Mock data for companies
const companies = [
  {
    id: "COMP-001",
    name: "TechCorp Kenya Ltd",
    sector: "Technology",
    location: "Nairobi",
    status: "active",
    interestRate: 7.0,
    rateName: "Standard Rate",
    totalEmployees: 156,
    acceptedTncs: 142,
    notAcceptedTncs: 14,
    activeLoans: 87,
    totalDisbursed: 4250000,
    joinedDate: "2026-01-20",
    contactPerson: "Jane Mwangi",
    contactEmail: "jane.mwangi@techcorp.co.ke",
    payrollDates: "25th of every month",
  },
  {
    id: "COMP-002",
    name: "Green Energy Solutions",
    sector: "Energy",
    location: "Nairobi",
    status: "active",
    interestRate: 5.5,
    rateName: "Premium Rate",
    totalEmployees: 89,
    acceptedTncs: 78,
    notAcceptedTncs: 11,
    activeLoans: 45,
    totalDisbursed: 2890000,
    joinedDate: "2026-02-05",
    contactPerson: "Peter Ochieng",
    contactEmail: "peter@greenenergy.co.ke",
    payrollDates: "Last working day",
  },
  {
    id: "COMP-003",
    name: "Nairobi Logistics",
    sector: "Transportation",
    location: "Mombasa",
    status: "active",
    interestRate: 8.5,
    rateName: "SME Rate",
    totalEmployees: 245,
    acceptedTncs: 198,
    notAcceptedTncs: 47,
    activeLoans: 112,
    totalDisbursed: 6780000,
    joinedDate: "2026-02-20",
    contactPerson: "Grace Wambui",
    contactEmail: "grace@nairobilogistics.co.ke",
    payrollDates: "15th and 30th",
  },
  {
    id: "COMP-004",
    name: "Safari Tours Ltd",
    sector: "Tourism",
    location: "Nairobi",
    status: "active",
    interestRate: 7.0,
    rateName: "Standard Rate",
    totalEmployees: 67,
    acceptedTncs: 52,
    notAcceptedTncs: 15,
    activeLoans: 28,
    totalDisbursed: 1450000,
    joinedDate: "2026-03-01",
    contactPerson: "David Kimani",
    contactEmail: "david@safaritours.co.ke",
    payrollDates: "28th of every month",
  },
  {
    id: "COMP-005",
    name: "Savannah Tech",
    sector: "Technology",
    location: "Nairobi",
    status: "pending_rate",
    interestRate: null,
    rateName: null,
    totalEmployees: 45,
    acceptedTncs: 0,
    notAcceptedTncs: 45,
    activeLoans: 0,
    totalDisbursed: 0,
    joinedDate: "2026-04-10",
    contactPerson: "Mary Njeri",
    contactEmail: "mary@savannahtech.co.ke",
    payrollDates: "25th of every month",
  },
  {
    id: "COMP-006",
    name: "Mombasa Shipping Co",
    sector: "Transportation",
    location: "Mombasa",
    status: "inactive",
    interestRate: 7.0,
    rateName: "Standard Rate",
    totalEmployees: 178,
    acceptedTncs: 145,
    notAcceptedTncs: 33,
    activeLoans: 0,
    totalDisbursed: 3200000,
    joinedDate: "2025-06-15",
    contactPerson: "Hassan Ali",
    contactEmail: "hassan@mombasashipping.co.ke",
    payrollDates: "Last working day",
  },
]

const statusConfig = {
  active: { label: "Active", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  pending_rate: { label: "Pending Rate", color: "bg-orange-100 text-orange-700", icon: Clock },
  inactive: { label: "Inactive", color: "bg-muted text-muted-foreground", icon: XCircle },
}

export default function CompaniesPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sectorFilter, setSectorFilter] = useState("all")
  const [selectedCompany, setSelectedCompany] = useState<typeof companies[0] | null>(null)
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false)

  const sectors = [...new Set(companies.map((c) => c.sector))]

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.contactPerson.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || company.status === statusFilter
    const matchesSector = sectorFilter === "all" || company.sector === sectorFilter
    return matchesSearch && matchesStatus && matchesSector
  })

  const activeCompanies = companies.filter((c) => c.status === "active")
  const totalEmployees = companies.reduce((sum, c) => sum + c.totalEmployees, 0)
  const totalAcceptedTncs = companies.reduce((sum, c) => sum + c.acceptedTncs, 0)
  const totalActiveLoans = companies.reduce((sum, c) => sum + c.activeLoans, 0)

  const handleViewCompany = (company: typeof companies[0]) => {
    setSelectedCompany(company)
    setIsDetailDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Company Management</h1>
        <p className="text-muted-foreground">
          View and manage all onboarded companies, their employees, and loan activity
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Companies</p>
                <p className="text-2xl font-bold text-foreground">{companies.length}</p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <ArrowUpRight className="h-3 w-3" />
                  {activeCompanies.length} active
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-secondary/30">
                <Users className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Employees</p>
                <p className="text-2xl font-bold text-foreground">{totalEmployees.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Across all companies</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-100">
                <UserCheck className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Accepted T&Cs</p>
                <p className="text-2xl font-bold text-foreground">{totalAcceptedTncs.toLocaleString()}</p>
                <p className="text-xs text-green-600">
                  {((totalAcceptedTncs / totalEmployees) * 100).toFixed(1)}% adoption
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Banknote className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Loans</p>
                <p className="text-2xl font-bold text-foreground">{totalActiveLoans}</p>
                <p className="text-xs text-muted-foreground">Currently disbursed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by company name or contact..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending_rate">Pending Rate</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sectorFilter} onValueChange={setSectorFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sector" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sectors</SelectItem>
                  {sectors.map((sector) => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Companies Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Companies</CardTitle>
          <CardDescription>
            {filteredCompanies.length} companies found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Interest Rate</TableHead>
                <TableHead>Employees</TableHead>
                <TableHead>T&C Acceptance</TableHead>
                <TableHead>Active Loans</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCompanies.map((company) => {
                const status = statusConfig[company.status as keyof typeof statusConfig]
                const StatusIcon = status.icon
                const tncPercentage = company.totalEmployees > 0
                  ? (company.acceptedTncs / company.totalEmployees) * 100
                  : 0

                return (
                  <TableRow key={company.id}>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">{company.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{company.sector}</span>
                          <span>|</span>
                          <span>{company.location}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {company.interestRate ? (
                        <div className="space-y-1">
                          <span className="text-primary font-semibold">{company.interestRate}%</span>
                          <p className="text-xs text-muted-foreground">{company.rateName}</p>
                        </div>
                      ) : (
                        <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200">
                          Not Assigned
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{company.totalEmployees}</span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2 min-w-[140px]">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-green-600">{company.acceptedTncs} accepted</span>
                          <span className="text-muted-foreground">{company.notAcceptedTncs} pending</span>
                        </div>
                        <Progress value={tncPercentage} className="h-2" />
                        <p className="text-xs text-muted-foreground text-right">{tncPercentage.toFixed(0)}%</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="font-medium">{company.activeLoans}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={status.color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1"
                        onClick={() => handleViewCompany(company)}
                      >
                        <Eye className="h-3 w-3" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Company Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              {selectedCompany?.name}
            </DialogTitle>
            <DialogDescription>
              Company details and employee statistics
            </DialogDescription>
          </DialogHeader>
          {selectedCompany && (
            <div className="space-y-6">
              {/* Company Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Sector</p>
                  <p className="font-medium">{selectedCompany.sector}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{selectedCompany.location}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Contact Person</p>
                  <p className="font-medium">{selectedCompany.contactPerson}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Contact Email</p>
                  <p className="font-medium">{selectedCompany.contactEmail}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Payroll Dates</p>
                  <p className="font-medium">{selectedCompany.payrollDates}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Joined Date</p>
                  <p className="font-medium">{new Date(selectedCompany.joinedDate).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Loan Rate */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Assigned Loan Rate</p>
                    {selectedCompany.interestRate ? (
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-2xl font-bold text-primary">{selectedCompany.interestRate}%</span>
                        <Badge variant="outline">{selectedCompany.rateName}</Badge>
                      </div>
                    ) : (
                      <Badge variant="outline" className="mt-1 bg-orange-100 text-orange-700 border-orange-200">
                        No Rate Assigned
                      </Badge>
                    )}
                  </div>
                  <Button variant="outline" size="sm">Change Rate</Button>
                </div>
              </div>

              {/* Employee Stats */}
              <div>
                <h3 className="font-semibold mb-4">Employee Statistics</h3>
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-secondary/30">
                          <Users className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{selectedCompany.totalEmployees}</p>
                          <p className="text-xs text-muted-foreground">Total Onboarded</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-100">
                          <UserCheck className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{selectedCompany.acceptedTncs}</p>
                          <p className="text-xs text-muted-foreground">Accepted T&Cs</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-orange-100">
                          <UserX className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{selectedCompany.notAcceptedTncs}</p>
                          <p className="text-xs text-muted-foreground">Pending T&Cs</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* T&C Adoption Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">T&C Adoption Rate</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedCompany.totalEmployees > 0
                      ? ((selectedCompany.acceptedTncs / selectedCompany.totalEmployees) * 100).toFixed(1)
                      : 0}%
                  </p>
                </div>
                <Progress
                  value={
                    selectedCompany.totalEmployees > 0
                      ? (selectedCompany.acceptedTncs / selectedCompany.totalEmployees) * 100
                      : 0
                  }
                  className="h-3"
                />
              </div>

              {/* Loan Activity */}
              <div>
                <h3 className="font-semibold mb-4">Loan Activity</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-6 w-6 text-primary" />
                      <div>
                        <p className="text-2xl font-bold text-primary">{selectedCompany.activeLoans}</p>
                        <p className="text-sm text-muted-foreground">Active Loans</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-secondary/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Banknote className="h-6 w-6 text-secondary-foreground" />
                      <div>
                        <p className="text-2xl font-bold">KES {(selectedCompany.totalDisbursed / 1000000).toFixed(1)}M</p>
                        <p className="text-sm text-muted-foreground">Total Disbursed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Employees Taking Loans */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Employees Actively Taking Loans</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-2xl font-bold">{selectedCompany.activeLoans}</span>
                      <span className="text-muted-foreground">of {selectedCompany.acceptedTncs} eligible</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {selectedCompany.acceptedTncs > 0
                        ? ((selectedCompany.activeLoans / selectedCompany.acceptedTncs) * 100).toFixed(1)
                        : 0}% loan uptake rate
                    </p>
                  </div>
                  <Button variant="outline" size="sm">View Employees</Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
