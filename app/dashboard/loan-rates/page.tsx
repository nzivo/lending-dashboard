"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Percent,
  Plus,
  Edit2,
  Trash2,
  Building2,
  CheckCircle2,
  AlertCircle,
  History,
} from "lucide-react"

// Mock data for loan rates catalogue
const loanRates = [
  {
    id: "RATE-001",
    name: "Standard Rate",
    interestRate: 7.0,
    processingFee: 1.5,
    maxLoanPercent: 50,
    minTenure: 1,
    maxTenure: 30,
    status: "active",
    companiesCount: 12,
    createdAt: "2026-01-15",
    description: "Standard interest rate for most companies",
  },
  {
    id: "RATE-002",
    name: "Premium Rate",
    interestRate: 5.5,
    processingFee: 1.0,
    maxLoanPercent: 60,
    minTenure: 1,
    maxTenure: 45,
    status: "active",
    companiesCount: 5,
    createdAt: "2026-02-01",
    description: "Preferential rate for large corporate partners",
  },
  {
    id: "RATE-003",
    name: "SME Rate",
    interestRate: 8.5,
    processingFee: 2.0,
    maxLoanPercent: 40,
    minTenure: 1,
    maxTenure: 30,
    status: "active",
    companiesCount: 25,
    createdAt: "2026-02-15",
    description: "Rate for small and medium enterprises",
  },
  {
    id: "RATE-004",
    name: "Promotional Rate",
    interestRate: 4.0,
    processingFee: 0.5,
    maxLoanPercent: 50,
    minTenure: 1,
    maxTenure: 30,
    status: "inactive",
    companiesCount: 0,
    createdAt: "2026-03-01",
    description: "Special promotional rate - limited time",
  },
]

// Mock data for companies without rates assigned
const companiesWithoutRates = [
  { id: "COMP-005", name: "Savannah Tech", status: "pending_rate", sector: "Technology" },
  { id: "COMP-006", name: "Mombasa Shipping Co", status: "pending_rate", sector: "Transportation" },
  { id: "COMP-007", name: "Lake Victoria Fisheries", status: "pending_rate", sector: "Agriculture" },
]

// Mock data for companies with rates
const companiesWithRates = [
  { id: "COMP-001", name: "TechCorp Kenya Ltd", rate: "Standard Rate", interestRate: 7.0, assignedDate: "2026-01-20", status: "active" },
  { id: "COMP-002", name: "Green Energy Solutions", rate: "Premium Rate", interestRate: 5.5, assignedDate: "2026-02-05", status: "active" },
  { id: "COMP-003", name: "Nairobi Logistics", rate: "SME Rate", interestRate: 8.5, assignedDate: "2026-02-20", status: "active" },
  { id: "COMP-004", name: "Safari Tours Ltd", rate: "Standard Rate", interestRate: 7.0, assignedDate: "2026-03-01", status: "active" },
]

// Rate change history
const rateHistory = [
  { id: 1, company: "TechCorp Kenya Ltd", oldRate: "SME Rate", newRate: "Standard Rate", changedBy: "Admin John", changedAt: "2026-04-01", reason: "Company upgraded to tier 1" },
  { id: 2, company: "Safari Tours Ltd", oldRate: "Premium Rate", newRate: "Standard Rate", changedBy: "Admin Mary", changedAt: "2026-03-15", reason: "Volume threshold not met" },
]

export default function LoanRatesPage() {
  const [activeTab, setActiveTab] = useState("catalogue")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedRate, setSelectedRate] = useState<typeof loanRates[0] | null>(null)
  const [selectedCompany, setSelectedCompany] = useState<string>("")
  const [assignedRate, setAssignedRate] = useState<string>("")

  const [newRate, setNewRate] = useState({
    name: "",
    interestRate: "",
    processingFee: "",
    maxLoanPercent: "",
    minTenure: "1",
    maxTenure: "30",
    description: "",
  })

  const handleCreateRate = () => {
    alert(`Rate "${newRate.name}" created successfully!`)
    setIsCreateDialogOpen(false)
    setNewRate({
      name: "",
      interestRate: "",
      processingFee: "",
      maxLoanPercent: "",
      minTenure: "1",
      maxTenure: "30",
      description: "",
    })
  }

  const handleAssignRate = () => {
    alert(`Rate assigned to company successfully!`)
    setIsAssignDialogOpen(false)
    setSelectedCompany("")
    setAssignedRate("")
  }

  const handleEditRate = () => {
    alert(`Rate updated successfully!`)
    setIsEditDialogOpen(false)
    setSelectedRate(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loan Rate Management</h1>
          <p className="text-muted-foreground">
            Create and manage interest rates, assign rates to companies
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Building2 className="h-4 w-4" />
                Assign Rate
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Assign Rate to Company</DialogTitle>
                <DialogDescription>
                  Select a company and assign an interest rate. Companies cannot be activated without a rate.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Select Company</Label>
                  <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a company" />
                    </SelectTrigger>
                    <SelectContent>
                      {companiesWithoutRates.map((company) => (
                        <SelectItem key={company.id} value={company.id}>
                          <div className="flex items-center gap-2">
                            <span>{company.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {company.sector}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {companiesWithoutRates.length === 0 && (
                    <p className="text-sm text-muted-foreground">All companies have rates assigned</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Select Rate</Label>
                  <Select value={assignedRate} onValueChange={setAssignedRate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a rate" />
                    </SelectTrigger>
                    <SelectContent>
                      {loanRates
                        .filter((r) => r.status === "active")
                        .map((rate) => (
                          <SelectItem key={rate.id} value={rate.id}>
                            <div className="flex items-center gap-2">
                              <span>{rate.name}</span>
                              <span className="text-muted-foreground">({rate.interestRate}%)</span>
                            </div>
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAssignDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleAssignRate}
                  disabled={!selectedCompany || !assignedRate}
                  className="bg-primary text-primary-foreground"
                >
                  Assign Rate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary text-primary-foreground">
                <Plus className="h-4 w-4" />
                Create Rate
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Loan Rate</DialogTitle>
                <DialogDescription>
                  Define a new interest rate configuration for the catalogue
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="rateName">Rate Name *</Label>
                  <Input
                    id="rateName"
                    placeholder="e.g., Corporate Premium"
                    value={newRate.name}
                    onChange={(e) => setNewRate({ ...newRate, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="interestRate">Interest Rate (%) *</Label>
                    <Input
                      id="interestRate"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 7.0"
                      value={newRate.interestRate}
                      onChange={(e) => setNewRate({ ...newRate, interestRate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="processingFee">Processing Fee (%) *</Label>
                    <Input
                      id="processingFee"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 1.5"
                      value={newRate.processingFee}
                      onChange={(e) => setNewRate({ ...newRate, processingFee: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxLoanPercent">Max Loan (% of Salary) *</Label>
                  <Input
                    id="maxLoanPercent"
                    type="number"
                    placeholder="e.g., 50"
                    value={newRate.maxLoanPercent}
                    onChange={(e) => setNewRate({ ...newRate, maxLoanPercent: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="minTenure">Min Tenure (Days)</Label>
                    <Input
                      id="minTenure"
                      type="number"
                      value={newRate.minTenure}
                      onChange={(e) => setNewRate({ ...newRate, minTenure: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxTenure">Max Tenure (Days)</Label>
                    <Input
                      id="maxTenure"
                      type="number"
                      value={newRate.maxTenure}
                      onChange={(e) => setNewRate({ ...newRate, maxTenure: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe when this rate should be used..."
                    value={newRate.description}
                    onChange={(e) => setNewRate({ ...newRate, description: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateRate}
                  disabled={!newRate.name || !newRate.interestRate || !newRate.processingFee || !newRate.maxLoanPercent}
                  className="bg-primary text-primary-foreground"
                >
                  Create Rate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Percent className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Rates</p>
                <p className="text-2xl font-bold text-foreground">
                  {loanRates.filter((r) => r.status === "active").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-secondary/30">
                <Building2 className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Companies with Rates</p>
                <p className="text-2xl font-bold text-foreground">{companiesWithRates.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-orange-100">
                <AlertCircle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Assignment</p>
                <p className="text-2xl font-bold text-foreground">{companiesWithoutRates.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-100">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Interest Rate</p>
                <p className="text-2xl font-bold text-foreground">
                  {(loanRates.filter((r) => r.status === "active").reduce((sum, r) => sum + r.interestRate, 0) / loanRates.filter((r) => r.status === "active").length).toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="catalogue" className="gap-2">
            <Percent className="h-4 w-4" />
            Rate Catalogue
          </TabsTrigger>
          <TabsTrigger value="assignments" className="gap-2">
            <Building2 className="h-4 w-4" />
            Company Assignments
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <History className="h-4 w-4" />
            Change History
          </TabsTrigger>
        </TabsList>

        {/* Rate Catalogue Tab */}
        <TabsContent value="catalogue" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Interest Rate Catalogue</CardTitle>
              <CardDescription>
                Pre-configured loan rates that can be assigned to companies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {loanRates.map((rate) => (
                  <Card key={rate.id} className="border">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">{rate.name}</h3>
                            <Badge
                              variant={rate.status === "active" ? "default" : "secondary"}
                              className={rate.status === "active" ? "bg-green-100 text-green-700" : ""}
                            >
                              {rate.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{rate.description}</p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedRate(rate)
                              setIsEditDialogOpen(true)
                            }}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-xs text-muted-foreground">Interest Rate</p>
                          <p className="text-lg font-bold text-primary">{rate.interestRate}%</p>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-xs text-muted-foreground">Processing Fee</p>
                          <p className="text-lg font-bold text-foreground">{rate.processingFee}%</p>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-xs text-muted-foreground">Max Loan</p>
                          <p className="text-lg font-bold text-foreground">{rate.maxLoanPercent}%</p>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-xs text-muted-foreground">Tenure</p>
                          <p className="text-lg font-bold text-foreground">{rate.minTenure}-{rate.maxTenure} days</p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {rate.companiesCount} companies using this rate
                        </span>
                        <span className="text-muted-foreground">
                          Created: {new Date(rate.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Company Assignments Tab */}
        <TabsContent value="assignments" className="mt-6 space-y-6">
          {/* Pending Assignments */}
          {companiesWithoutRates.length > 0 && (
            <Card className="border-orange-200 bg-orange-50/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-orange-700">
                  <AlertCircle className="h-5 w-5" />
                  Pending Rate Assignment
                </CardTitle>
                <CardDescription>
                  These companies cannot be activated until a loan rate is assigned
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Sector</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {companiesWithoutRates.map((company) => (
                      <TableRow key={company.id}>
                        <TableCell className="font-medium">{company.name}</TableCell>
                        <TableCell>{company.sector}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200">
                            Pending Rate
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            onClick={() => {
                              setSelectedCompany(company.id)
                              setIsAssignDialogOpen(true)
                            }}
                          >
                            Assign Rate
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Assigned Companies */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Companies with Assigned Rates</CardTitle>
              <CardDescription>
                Manage and update loan rates for active companies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Assigned Rate</TableHead>
                    <TableHead>Interest</TableHead>
                    <TableHead>Assigned Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companiesWithRates.map((company) => (
                    <TableRow key={company.id}>
                      <TableCell className="font-medium">{company.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{company.rate}</Badge>
                      </TableCell>
                      <TableCell className="text-primary font-semibold">{company.interestRate}%</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(company.assignedDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-700">Active</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" className="gap-1">
                          <Edit2 className="h-3 w-3" />
                          Change Rate
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Change History Tab */}
        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Rate Change History</CardTitle>
              <CardDescription>
                Audit trail of all rate changes for companies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Previous Rate</TableHead>
                    <TableHead>New Rate</TableHead>
                    <TableHead>Changed By</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rateHistory.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.company}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-muted">{record.oldRate}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.newRate}</Badge>
                      </TableCell>
                      <TableCell>{record.changedBy}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(record.changedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="max-w-xs truncate text-muted-foreground">
                        {record.reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Rate Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Loan Rate</DialogTitle>
            <DialogDescription>
              Update the configuration for {selectedRate?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedRate && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editRateName">Rate Name *</Label>
                <Input
                  id="editRateName"
                  defaultValue={selectedRate.name}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editInterestRate">Interest Rate (%) *</Label>
                  <Input
                    id="editInterestRate"
                    type="number"
                    step="0.1"
                    defaultValue={selectedRate.interestRate}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editProcessingFee">Processing Fee (%) *</Label>
                  <Input
                    id="editProcessingFee"
                    type="number"
                    step="0.1"
                    defaultValue={selectedRate.processingFee}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editMaxLoanPercent">Max Loan (% of Salary) *</Label>
                <Input
                  id="editMaxLoanPercent"
                  type="number"
                  defaultValue={selectedRate.maxLoanPercent}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editMinTenure">Min Tenure (Days)</Label>
                  <Input
                    id="editMinTenure"
                    type="number"
                    defaultValue={selectedRate.minTenure}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editMaxTenure">Max Tenure (Days)</Label>
                  <Input
                    id="editMaxTenure"
                    type="number"
                    defaultValue={selectedRate.maxTenure}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDescription">Description</Label>
                <Textarea
                  id="editDescription"
                  defaultValue={selectedRate.description}
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStatus">Status</Label>
                <Select defaultValue={selectedRate.status}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditRate} className="bg-primary text-primary-foreground">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
